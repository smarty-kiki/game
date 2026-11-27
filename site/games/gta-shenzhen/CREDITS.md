# 鸣谢

原作：**GTA Shenzhen**（v0.5.0）— https://gtashenzhen.com/
原页面与构建产物均未署名作者，因此本页不臆造署名。

本页是 PLAY/ARCHIVE · 玩者档案 的非商业静态镜像。一座用真实 OpenStreetMap 路网与楼块搭成的深圳开放城市：可以飞行、步行、开车，召唤宇航员在城中漫步，并用光球连锁点亮全城。游戏本身即为中文，无需汉化；玩法、画面与代码保持不变。

**地图数据**

- 路网、楼块与地形数据来自 OpenStreetMap，© OpenStreetMap contributors，以 ODbL 1.0 许可提供：https://www.openstreetmap.org/copyright
- 镜像内 `city.json`（约 30 MB）是原作随站点提供的同一份深圳城市数据。

**对原站的改动**

- 只把脚本里的绝对资源路径改为相对路径（`/city.json`、`/models/…`），以支持子目录部署；其余代码未改动。
- 原站的分析、统计或平台脚本：构建产物中没有发现，镜像也不添加。
- 游戏页面不向任何外部地址发送请求；所有模型（宇航员、行人、车辆、近景树）与城市数据都在本目录内。

**模型与素材**

- `models/astronaut.glb`（约 20 MB）、`models/astronaut-anim/astronaut-rigged.glb`、`models/fp-arms/arm.glb`、`models/ped/ped.glb` 与 `models/cars/*.glb`、`models/trees/*` 均来自原作站点，版权归原作者所有。
- three.js 与其它运行时依赖已打包在 `assets/index-BQNgYKyh.js` 中。

原页面没有提供许可条款；本镜像按「玩者档案」的非商业、署名与联系即删原则收录，不收取任何费用。版权归原作者所有。下架联系：378031327@qq.com。
