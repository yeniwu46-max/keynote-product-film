# Keynote Product Film

为软件制作有发布会感的演示片。用真实操作组织分镜，让光标带路，再用镜头把结果送到观众眼前。包含中文导演手册、逐帧分镜、可编辑的 React / Remotion 示例和验片工具。

**[观看 1080p 60 fps 有声版](https://raw.githubusercontent.com/yeniwu46-max/keynote-product-film/v1.1.0/assets/demo.mp4)** · [下载 4K 60 fps 母版](https://github.com/yeniwu46-max/keynote-product-film/releases/download/v1.1.0/Margin-4K60.mp4) · [下载完整 Skill](https://github.com/yeniwu46-max/keynote-product-film/releases/download/v1.1.0/keynote-product-film.zip)

[![Margin 动态预览。光标选中原文，摘录卡飞入收藏栏，折叠成书签。](assets/demo.gif)](https://raw.githubusercontent.com/yeniwu46-max/keynote-product-film/v1.1.0/assets/demo.mp4)

**Margin** 是为这个示例设计的虚构笔记软件。16 秒里，镜头穿过 LINE. 的字母 I，光标打开笔记、拖选原话、点击收藏。摘录卡带着原句飞进右栏，计数从 0 滚到 1，最后卡片折成品牌书签。网页动图静音，点击上图可打开带有原创立体声配乐的高清版。

| 想复刻哪一段 | 直接看实现 | 导演笔记 |
|---|---|---|
| 越框大字和穿字 | [KineticText](assets/starter/src/components/KineticText.tsx) · [TextMaskReveal](assets/starter/src/components/TextMaskReveal.tsx) | [字效与遮罩](references/typography.md) |
| 圆角透视窗口与鼠标拖选 | [FloatingWindow](assets/starter/src/components/FloatingWindow.tsx) · [SmartCursor](assets/starter/src/components/SmartCursor.tsx) | [鼠标动作](references/cursor-motion.md) |
| 飞行卡片与回到全貌 | [CameraRig](assets/starter/src/components/CameraRig.tsx) · [SharedElement](assets/starter/src/components/SharedElement.tsx) | [镜头运动](references/camera-motion.md) |
| 卡片收成书签 | [LogoMorph](assets/starter/src/components/LogoMorph.tsx) | [分镜取舍](references/directing.md) |
| 音乐、点击和飞行声 | [make-audio.mjs](assets/starter/make-audio.mjs) | [声音设计](references/sound-design.md) |

## 先看现有片子哪里不够好

这套方法来自一次课堂模拟软件的重剪。最初的片子把大量时间留给评课，前面的教学过程很难看清。重剪后仍有可取舍的地方：资源段在 8.8 秒里做了四次操作，真正解释下一幕的问题只在结尾短暂停留。与之相对，学生发问时的稳定长镜头让观众读得完，同一个问题在回放里再次出现，观众能够理解拖动时间线的价值。[按时间点阅读完整复盘](references/critique.md)

## 用它制作一条片

先定一个结果，比如“教师能找回刚才学生提问的那一刻”。围绕这个结果安排实录，再给开场动词、鼠标落点和回看时间码设计运动。先做第一次成功操作和最难的跨界面样段，最后静音缩小验故事、开声验节奏。[导演指令](SKILL.md) · [分镜、采集与验片工作纸](references/production.md)

### 在 Codex 中使用

下载并解压仓库，把含有 `SKILL.md` 的整层目录命名为 `keynote-product-film`。放入目标项目的 `.agents/skills/` 后，文件位置应为 `.agents/skills/keynote-product-film/SKILL.md`。打开该项目的新聊天，在消息中输入 `$keynote-product-film`，附上产品入口、可用素材、参考片和交付要求。[Codex skills 使用说明](https://developers.openai.com/codex/skills)

**审已有片**

> 用 $keynote-product-film 看我的成片。先指出三个最影响首次观看的问题，给出秒数、画面依据和剪法。重点检查鼠标是否带对了视线，静音时能否看懂结果。

**制作或重剪**

> 用 $keynote-product-film 给我的软件做一条约一分钟的官网发布片。观众是首次使用的人，核心操作是从一段会议录音跳回被引用的原话。可以采集本地演示页面。品牌用紫白，无旁白，英文字幕。先交代会拍到什么，再完成两个样段、全片和可编辑工程。

### 自己改样片

在仓库根目录执行以下命令。需安装支持锁定依赖的 Node.js 与 npm，首次运行 Remotion 需要可用的 Chromium。已有本机浏览器时可用 `CHROME_PATH` 指向其可执行文件。

```sh
cd assets/starter
npm ci
npm run dev
```

在 Studio 中选择 **Margin**。声音由本地脚本自动生成。修改节拍或关键帧后，重新启动 Studio 以刷新声音。在 assets/starter 下运行以下命令。

```sh
npm run typecheck
npm run render
npm run master
```

- `render` 输出 1920 × 1080 的 `out/demo.mp4`。使用 `master` 可在合成阶段以两倍尺寸渲染，输出 3840 × 2160 的 `out/Margin-4K60.mp4`。两者均为 60 fps，960 帧。
- 在 [film.json](assets/starter/src/film.json) 里换产品名、品牌色、开场前两个词、原文两行与主要动作时间。最后一个词 LINE. 是 [TextMaskReveal](assets/starter/src/components/TextMaskReveal.tsx) 中手工绘制的轮廓，改它时请同步调整镜头中心和开口。
- [Notebook](assets/starter/src/scenes/Notebook.tsx) 编排场景与鼠标轨迹。将演示改为自己的产品时，先对齐真实点击坐标，再修改取景、字幕和阅读时间。固定布局按 1920 × 1080 的逻辑画布设计，导出尺寸用渲染比例调整。
- 从 v1.0.0 迁移请参考[旧版示例](https://github.com/yeniwu46-max/keynote-product-film/tree/v1.0.0/assets/starter)。新版使用 60 fps，摘录分成两行，动作时间和旧版有所区别。保留旧工程并把自己的文案迁到新配置。

### 核对成片

安装 Python 3.9+ 和带 ffprobe 的 FFmpeg。在仓库根目录运行以下命令。脚本完整解码视频和首条音轨，核对规格并测量真峰值。视觉检查见[验片工作纸](references/quality-check.md)。

```sh
python scripts/audit_video.py assets/demo.mp4 --size 1920x1080 --fps 60 --frames 960 --audio audible
```

## 开源与署名

本仓库原创的导演文字、示例代码、示例画面和合成配乐采用 [MIT 许可证](LICENSE)。示例通过 npm 使用 React、Remotion 和 Inter 可变字体，各依赖适用各自许可。商业使用 Remotion 请参照其[官方许可说明](https://www.remotion.dev/docs/license)。发布自己的案例时，按实际使用范围处理产品录像、字体、配乐和人物画面。

导演方法的参考包括 [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) 与 [product-launch-motion](https://github.com/AbubakrChan/product-launch-motion)。本仓库中的 Margin 样例可独立安装与渲染。
