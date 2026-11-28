# 鸣谢

原作：**流明工坊 / Luminati — A 2.5D pixel-art engine for three.js** — 原项目未署名作者，因此不臆造署名 — https://lumina-static-584822.gitlab.io/ （源码：https://gitlab.com/stubborn-hug/lumina-static ，GitLab 命名空间 stubborn-hug 仅为托管位置）

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。原作不是一个单独的游戏，而是一个建立在 three.js 上的 2.5D 像素艺术引擎展示台：四篇带章节与存档的冒险、七张独立关卡，以及一间关卡编辑器。所有可游玩内容与编辑器均已收录。

**汉化范围**

- 启动页、冒险与关卡目录、操作说明、HUD、设置与编辑器主界面均为简体中文。
- 游戏使用原项目自带的中文语言表，并将默认语言改为简体中文；启动页与编辑器补译了上游没有中文的标题、菜单与说明。
- 上游没有提供“奥瑞利斯”（Aurelis）关卡的语言表：本镜像补译了该关卡的名称、简介、地名、观景说明、NPC 姓名与头衔、货品与区域横幅，直接写入 `levels/aurelis.json`。因此即使切换到英文或日文，这一关的名称仍显示中文。
- 编辑器是预构建的英文界面，且没有界面语言表；本镜像加入本地脚本 `editor-zh.js`，翻译可见的菜单、工具目录、手势说明、状态栏与主要提示。选中物件后的深层属性字段、部分弹窗以及画布上的原始关卡数据（对象 ID、文件名等）仍保持英文。
- 玩法、数值、场景、画面与音频未改动。

**许可与署名**

- 原项目页面与源码仓库均未声明再分发许可，仓库中的 README 为 GitLab Pages 模板；本页按本站非商业、不篡改署名与联系即删的原则收录，版权归原作者所有。
- 基于 three.js r186（MIT，许可见 `licenses/three.txt`）。
- 调试面板随附 lil-gui 0.21（MIT，© 2019 George Michael Brower，许可见 `licenses/lil-gui.txt`）。
- 字体均为 SIL Open Font License 1.1：Jersey 10 / Jersey 15（The Soft Type Project Authors）、Tiny5、Noto Sans SC / Noto Sans JP（© 2014–2021 Adobe）、DotGothic16、Cinzel、Crimson Pro。完整许可已放入 `licenses/`；所有 woff2 与字体样式均已本地化。
- 关卡的剧情、美术与音乐均为原项目内容。

**镜像说明**

- 完整约 23 MB、843 个文件，首次打开启动页只加载少量 CSS；进入游戏或编辑器后按关卡与模块按需加载。
- 原页面引用的 Google Fonts 已改为本地字体，外部字体预连接与 Discord 邀请链接已移除。页面不向任何外部地址发送请求。
- 原站为纯静态站点，没有平台 SDK、分析、在线排行榜或远程存档。
- 存档、语言与画面设置、字体选项和编辑器自动保存只写入浏览器 `localStorage`。
- 编辑器会请求 `/api/levels`（仅开发服务器提供的目录接口）；静态托管下与原始静态站一样返回 404，随后从本地关卡目录读取，功能不受影响。
- 操作：`WASD` 移动，`Shift` 奔跑，`Space` 交谈 / 查看，`F` / `Enter` 选择回答，`Q` / `E` 旋转镜头，`Z` / `X` 缩放，`H` 隐藏操作说明，`T` 切换时段，`R` 切换天气，`M` 音乐，`N` / `Tab` 世界地图。主要使用键盘与鼠标；触屏操作未在此镜像中验证。

所有权利归原作者所有。汉化与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
