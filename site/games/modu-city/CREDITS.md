# 鸣谢

原作：**魔都 City** — Helloworldrex — https://modu.city

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。在浏览器里逛上海：外滩、陆家嘴、南京路；步行、开车、坐轮渡、送外卖、拍照片，路人和车流在城里自行来往。

**汉化范围**

- 游戏本身即为简体中文，无需汉化；设置里的「语言 · Language」仍可在中文 / English 之间切换，选择保存在浏览器本地。
- 标题、载入提示、HUD、手机菜单、地图、任务、车行、电台、拍照与设置均保持原作者的简体中文文案。
- 玩法、数值、城市数据、画面与音频未改动。

**联网接口的降级处理**

- 移除原站在 `www.modu.city`、`http://modu.city` 与 `https://modu.city` 之间跳转的脚本，避免镜像站把访问者带离本地页面。
- 路人对话接口 `./api/talk` 已断开：对话改用原作者写在本地的预设台词，并标注「预设台词」。
- 意见反馈接口 `./api/feedback` 已断开：反馈面板保留「复制到剪贴板」与「存成文件」两种本地导出方式。
- 页面其余部分不向任何外部地址发送请求；所有素材已随镜像本地化。

**许可与署名**

- 原站未声明游戏代码的再分发许可，按本站非商业、署名与联系即删的原则收录，版权归作者 Helloworldrex 所有。
- 地图数据 © OpenStreetMap 贡献者，ODbL 许可（https://www.openstreetmap.org/copyright）。
- 人物模型：Microsoft Rocketbox（MIT，见 `licenses/rocketbox-MIT.txt`）、MakeHuman（CC0）。
- 地面与墙面材质：ambientCG（CC0）；天空：Poly Haven（CC0）。
- 车模（Sketchfab，有改动：删去车标、车牌与贴图，减面，改名与车漆）：
  “Mercedes Benz G-class W263”、“Porsche 911 (930) Turbo 1975” by Lexyc16（CC BY 4.0）；
  “low-poly Volkswagen Passat B8” by D_U（CC BY 4.0）；
  “Tesla M3 model” by wintrez（CC BY 4.0）；
  “FREE Concept Car 001 / 037” by Unity Fan youtube channel（作者声明 CC0）；
  “2019 Ferrari 488 Pista” by Ddiaz Design（CC BY 4.0）。
- 游艇模型：“Yacht” by Sergei (sergeif)（CC BY 4.0）。
- 楼面照片：按作者随城市数据提供的逐张署名使用，并作过改动；贴图按同样授权公开。游戏内「手机 → 素材来源」保留了完整列表。
- 程序库：three.js（MIT，见 `licenses/three-MIT.txt`）、Rapier（Apache 2.0，见 `licenses/rapier-Apache-2.0.txt`）。CC BY 4.0 全文见 `licenses/CC-BY-4.0.txt`。

**镜像说明**

- 完整约 19 MB；城市数据约 0.7 MB，五个素材包约 13 MB，其余为脚本、贴图与音效。首次载入需要解包与预热，耗时取决于设备。
- 优先使用 WebGPU；如果浏览器或显卡不支持，在地址后加 `?gl=1` 可改用 WebGL 2 运行。需要键盘与鼠标，支持手柄。
- 存档、语言、视角模式与灵敏度只写入浏览器 `localStorage`。
- 页面不向任何外部地址发送请求；原站没有登录、支付、在线排行榜或平台导航需要移除。

所有权利归原作者及上述素材作者所有。汉化与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
