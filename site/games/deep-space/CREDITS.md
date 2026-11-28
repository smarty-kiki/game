# 鸣谢

原作：**深空 · 连续宇宙**（Deep Space）— Eray — https://github.com/Eray114514/Deep-Space （MIT 许可）

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。一个完全过程化、可在浏览器里无缝探索的宇宙：1,024 颗恒星系、八类可以着陆的行星、城镇与前哨、步行与跳伞，全部由种子生成。

**汉化范围**

- 原作自带完整简体中文，无需额外汉化；标题、载入、舰船 HUD、星图、前哨、武器、设置与全部游戏内文本均保持原中文。

**许可与署名**

- 游戏代码：MIT，版权 © Eray，见 `LICENSE`；three.js r185 及 examples/jsm 以 MIT 授权，随附于 `vendor/`。
- 配乐（`assets/audio/` 下 42 首 MP3，约 250 MB）：27 首由 Google DeepMind Lyria 3.5（经 Google Flow Music）生成，15 首为 Suno AI 生成，**不随 MIT 许可发布**，仅按非商业用途随原作分发；完整曲目与来源见 `THIRD_PARTY_NOTICES.md`。本镜像同样不作任何商业使用。
- 字体：Barlow / Barlow Semi Condensed，以 SIL Open Font License 1.1 授权，许可全文见 `assets/fonts/OFL-Barlow.txt`。
- 第三方库与素材的完整清单见 `THIRD_PARTY_NOTICES.md`。

**镜像说明**

- 全部运行时依赖（JavaScript、模型、贴图、音频与字体）均已本地化；three.js addons 从 `node_modules` 改为本地 `vendor/three-addons/`，资源路径从网站根目录改为相对路径以支持子目录部署。
- 页面不向任何外部地址发送请求；存档与设置只写入浏览器 `localStorage`。
- 完整约 270 MB，其中配乐约 250 MB 按场景懒加载；需要支持 WebGL 2 的桌面浏览器，支持键鼠（指针锁定），不支持触屏。

所有权利归原作者所有。镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
