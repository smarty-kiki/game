# 鸣谢

原作：**Cloud Pass** — Meng To / ThreeUI（页面品牌：Heron Post）— https://threeui.com/cloud-pass
独立页面：https://threeui.com/landing-pages/cloud-pass.html
中文名：云关

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。需要如实说明：**Cloud Pass 不是可玩的游戏，而是 ThreeUI 的互动三维展示页 / 短片式场景。** 你可以环顾 Lin 骑着摩托车驶过云关驿道的画面，切换日光、日出、日落、微光与夜晚，进入放映室拖动时间轴观看这段连续的骑行；它没有目标、分数、收集或失败条件。

**汉化范围**

- 页面标题与说明、载入与骑行提示、放映室、光照选择、暂停 / 继续、声音、重播、时间轴与无障碍标签均译为简体中文。
- 品牌名 Cloud Pass、Heron Post、角色名 Lin，以及页面中由代码绘制的场景与影片内容保持原样。
- 汉化只改界面文字，不改场景、光照、镜头、动画、声音与交互逻辑。

**许可与署名**

- 页面代码：MIT，版权 © 2026 Meng To，见 `LICENSE`；完整第三方许可文本见 `licenses/asset-licenses.txt`。
- three.js（MIT，© 2010–2023 three.js authors，见 `licenses/three.txt`）与 fflate / inflate 组件（MIT，© 2020 Arjun Barrett，见 `licenses/fflate-MIT.txt`）随页面打包，均已本地化。
- 字体：Geist（© 2024 The Geist Project Authors），SIL Open Font License 1.1，见 `licenses/geist-OFL.txt`。
- 贴图：Medieval Blocks 03、Rusty Metal Sheet、Rocky Gravel、Rock Face 03（Dario Barresi 与 Rico Cilliers），均来自 Poly Haven，CC0。
- 摩托车与角色模型由 Heron Post / Meng To 制作；角色与摩托的网格及 PBR 贴图使用 Tripo3D 生成后，由 Heron Post 完成装配、绑定与涂装。页面内附有完整素材鸣谢。
- 界面图标：Solar Linear icons by 480 Design，经 Iconify 分发，CC BY 4.0；详见 `licenses/asset-licenses.txt`。

**镜像说明**

- 完整约 4.7 MB：页面与 three.js 内联在 HTML 中；GLB 模型、贴图、AVIF / WebP 静帧与 Geist 字体均已下载到 `assets/` 并改写为相对路径。
- 本镜像直接采用 Cloud Pass 页面本体，不含 ThreeUI 站点外壳（如 Copy Prompt 按钮）以及外层的 Google Analytics、PromoteKit 推广脚本；页面本体没有联网接口，不向任何外部地址发送请求。
- 交互：拖动或用方向键环顾；向下滚动或按减号拉宽镜头，向上滚动或按加号收紧，Home 重置；双击画面也可复位。放映室可暂停、拖动时间轴、切换光照、开启声音与重播。
- 光照选择只写入浏览器 `localStorage`（键名 `heron-post-lighting`），没有其它存储。
- 无配音、无字幕；声音由 Web Audio 实时合成，默认关闭，点按放映室中的声音按钮开启。
- 浏览器不支持 WebGL 2 或分辨率受限时，会自动降级为同一场景的静态影片帧。

所有权利归原作者所有。汉化与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
