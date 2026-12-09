"""Check the exported film with ffprobe and FFmpeg. Python 3.9+, standard library only."""
import argparse
import json
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path


def run(command):
    completed = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if completed.returncode:
        raise ValueError(completed.stderr[-2000:].strip() or f"{command[0]} failed")
    return completed


def audit(args):
    probe = run(["ffprobe", "-v", "error", "-count_frames", "-show_streams", "-show_format",
                 "-of", "json", str(args.file)])
    if probe.stderr.strip():
        raise ValueError(probe.stderr.strip())
    media = json.loads(probe.stdout)
    video = next((s for s in media["streams"] if s["codec_type"] == "video"
                  and not s.get("disposition", {}).get("attached_pic")), None)
    if video is None:
        raise ValueError("No video stream")
    audio = next((s for s in media["streams"] if s["codec_type"] == "audio"), None)
    cmd = ["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-xerror", "-i", str(args.file),
           "-map", f"0:{video['index']}"]
    if audio:
        cmd += ["-map", f"0:{audio['index']}", "-af", "ebur128=peak=true:framelog=verbose"]
    decoded = run(cmd + ["-f", "null", "-"])
    rate = Fraction(video["avg_frame_rate"])
    size = f"{video['width']}x{video['height']}"
    frames = int(video["nb_read_frames"])
    report = {"file": args.file.name, "size": size, "average_fps": str(rate),
              "decoded_frames": frames, "duration_seconds": float(media["format"]["duration"]),
              "video_codec": video["codec_name"], "audio_codec": audio["codec_name"] if audio else None}
    issues = []
    if args.size and args.size.lower() != size:
        issues.append(f"Expected dimensions {args.size}")
    if args.fps and args.fps != rate:
        issues.append(f"Expected average rate {args.fps}")
    if args.frames is not None and args.frames != frames:
        issues.append(f"Expected {args.frames} decoded frames")
    if args.audio == "none" and audio:
        issues.append("Expected no audio stream")
    if args.audio == "audible" and not audio:
        issues.append("Audio stream missing")
    if audio:
        match = re.findall(r"Peak:\s*([-+]?(?:\d+(?:\.\d+)?|inf))\s*dBFS",
                           decoded.stderr, re.IGNORECASE)
        if not match:
            raise ValueError("FFmpeg did not report a true peak")
        peak = float(match[-1])
        report["true_peak_dbtp"] = "-inf" if peak == float("-inf") else peak
        report["channels"] = audio["channels"]
        if args.audio == "audible" and peak == float("-inf"):
            issues.append("The audio stream contains digital silence")
        if peak >= args.peak_limit:
            issues.append(f"True peak must be below {args.peak_limit:g} dBTP")
    report["issues"] = issues
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--size", help="Expected dimensions, e.g. 1920x1080")
    parser.add_argument("--fps", type=Fraction, help="Expected average frame rate, e.g. 30 or 30000/1001")
    parser.add_argument("--frames", type=int, help="Expected decoded frame count")
    parser.add_argument("--audio", choices=["any", "audible", "none"], default="any")
    parser.add_argument("--peak-limit", type=float, default=0.0, help="Exclusive true-peak ceiling in dBTP")
    args = parser.parse_args()
    try:
        report = audit(args)
    except (OSError, ValueError, KeyError, ZeroDivisionError) as exc:
        print(json.dumps({"file": args.file.name, "error": str(exc)}, ensure_ascii=False), file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return int(bool(report["issues"]))


if __name__ == "__main__":
    sys.exit(main())
