# 鸣谢

原作：**BILIBILI THEFT AUTO 1**（B站侠盗飞车 1）— Work-Fisher — https://github.com/Work-Fisher/BILIBILI-THEFT-AUTO
本页只收录仓库中的 `web/` 浏览器版；`desktop/` 的 Electron 版未包含在镜像内。

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。在虚构的海滨城市月湾（Moonbay）自由漫游：步行、开车、听 Moonbay FM、逛商店，也可以抢车兜风、和警察在街上周旋。原 B 站 TOY 作品页已失效，公开版本由作者在 GitHub 以网页版与 Windows 版发布。

**汉化范围**

- 游戏本身即为简体中文，界面、HUD、地图、商店、电话、任务提示、载具与电台名称均保持原作，无需翻译，也未改动任何中文文案。
- 仅补充页面标题、简介、分享卡片等站内元信息；玩法、数值、画面、音频与操作未改动。

**许可与署名**

- 原仓库**没有提供 LICENSE 文件**，也没有在 README 中声明开源许可证。本页按本站「非商业、署名、联系即删」的原则收录，版权归原作者 Work-Fisher 所有；若权利人不同意收录，请联系下架。
- “BILIBILI / 哔哩哔哩”名称与相关品牌归哔哩哔哩所有；本作是原作者的粉丝向同人作品，与哔哩哔哩官方无关，本镜像亦不代表任何官方立场。
- 第三方组件与素材：
  - three.js（MIT，许可见 `licenses/three.txt`，随附原文 `vendor/LICENSE-three.txt`）。
  - 人物模型与贴图：Microsoft Rocketbox Avatar Library（MIT，Copyright © 2020 Microsoft，许可见 `licenses/rocketbox-MIT.txt`；逐人物对应表见 `assets/models/CREDITS.md`）。
  - 音效：全部为 CC0 1.0，逐条来源见 `audio/sfx/CREDITS.md`（另存副本 `licenses/audio-sfx-CC0.md`）。
  - 音乐与默认电台 Moonbay FM：iamoneabe《Midnight Explosion》，CC0，来源 OpenGameArt；剪辑说明见 `audio/music/CREDITS.md`（另存副本 `licenses/audio-music-CC0.md`）。
  - 街边路人的英文短句为项目自带的合成语音（Seed TTS 2.0），文本与生成说明见 `audio/barks/lines.json`；播放时显示英文字幕，可在设置里关闭字幕。游戏没有主角配音，`site.json` 中 `playerVoice` 记为 `false`、`subtitles` 记为 `true`。
  - 界面使用系统字体，没有外链字体。

**镜像说明**

- 完整约 88 MB（`assets/` 约 52 MB、`audio/` 约 28 MB、`js/` 约 6.5 MB、`vendor/` 约 0.7 MB）。
- 原版在 `vendor/GLTFLoader.js`、`vendor/SkeletonUtils.js` 未就绪时会回退到 jsDelivr CDN；本镜像已把两处回退改为只读本站 `vendor/`，页面不向任何外部地址发请求。没有分析、平台 SDK、在线账号或排行榜接口。
- 存档、设置、车辆改装、商店与街区状态只写入浏览器 `localStorage`（若干 `bta1.*` 键与 `sunsetheat.settings`）；清空站点数据会重置进度。
- 默认进入月湾海岸自由漫游；也可用 `?world=ct` 进入玉埠、`?world=river` 进入旧江城。电台、行人短句与全部声音均已本地化随附。
- 操作：WASD 移动 · Shift 跑 · 空格跳 · 鼠标左键出拳/开火 · 按住右键或 J 瞄准 · Q 或 Tab 武器轮 · R 换弹 · F 上下车 · E 互动 · V 切换第一/第三人称 · M 大地图 · Esc 暂停；车内滚轮换电台、反斜杠开关电台。建议使用桌面版 Chrome 或 Edge。
- 本次未镜像 Windows / Electron 版及其可选神经渲染组件。

所有权利归原作者所有。镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
