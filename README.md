# Keynote Product Film

一个面向软件产品的发布片导演 skill。它从参考片和真实产品状态出发，帮你审片、选主操作、写可实拍的分镜，并用 Remotion 做出可以继续剪的工程。中文导演手册，英文原创样片。

![原创样片：一句原文从笔记移动到收藏栏](assets/demo.gif)

**Margin** 是虚构的笔记软件。9.6 秒里，开场的大字落成文档标题，鼠标点下 *Pin passage*，原文进入右栏，计数在抵达时从 0 变成 1。画面、文案和合成配乐专为这个示例制作。[播放有声 MP4](assets/demo.mp4)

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

在 Studio 里选 **Margin** 并拖动时间线。修改产品名、主色、原文、点击帧和停留时间后，渲染出 `out/demo.mp4`。声音由本地脚本随启动或渲染自动生成；修改音频节拍后可重启 Studio 以刷新音轨。

```sh
npm run typecheck
npm run render
```

| 想改什么 | 从哪里改 |
|---|---|
| 产品、标题、摘录、品牌色、帧率、动作落点 | [film.json](assets/starter/src/film.json) |
| 排版、真实截图或录像、镜头、光标与状态转场 | [Film.tsx](assets/starter/src/Film.tsx) |
| 和弦、节拍、按压声、结果落位声 | [make-audio.mjs](assets/starter/make-audio.mjs) |

例片按 1280 × 720、30 fps 编排。将它扩为完整产品片时，为新功能增加镜头，并重新确定音乐、事实来源与阅读时长。客户端缺的素材记入采集表，重建的界面在交付映射里注明。

### 检查实际导出

安装 Python 3.9+ 和带 `ffprobe` 的 FFmpeg。在仓库根目录运行以下命令。脚本完整解码视频和首条音轨，核对指定规格并测量音频真峰值。在有声和静音模式分别用 `--audio audible` 和 `--audio none`。规格不符会返回非零退出码。

```sh
python scripts/audit_video.py assets/demo.mp4 --size 1280x720 --fps 30 --frames 288 --audio audible
```

## 开源与署名

本仓库原创的导演文字、示例代码、示例画面和合成配乐采用 [MIT 许可证](LICENSE)。示例通过 npm 使用 React、Remotion 和 Inter 可变字体，各依赖适用各自许可。商业使用 Remotion 请参照其[官方许可说明](https://www.remotion.dev/docs/license)。发布自己的案例时，按实际使用范围处理产品录像、字体、配乐和人物画面。

导演方法的参考包括 [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) 与 [product-launch-motion](https://github.com/AbubakrChan/product-launch-motion)。本仓库中的 Margin 样例可独立安装与渲染。
