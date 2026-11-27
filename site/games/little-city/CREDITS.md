# 鸣谢

原作：**Little City** — Derek Yao — https://littlecity.io/
源码：https://github.com/yaoderek/littlecity.io （MIT 许可，构建产物发布在 `gh-pages` 分支）

本页是 PLAY/ARCHIVE · 玩者档案 的非商业汉化静态镜像。游戏本身内建简体中文，镜像直接使用官方 `zh` 语言包，界面、菜单、教程、图鉴与全部提示均为中文；玩法、程序化手绘画面、代码与音乐保持不变。镜像入口默认中文，也可以在游戏菜单里切换到其他语言。

**对原站的改动**

- 移除 PostHog 访问分析及其 SDK 分块（原站用于统计游玩与性能数据），页面不向任何外部地址发送请求。
- 静态资源的绝对路径改为相对路径，以支持子目录部署；游戏内分享链接改为指向当前镜像页面。
- 移除原站的 SEO 静态页面（`/about/`、`/guide/` 各语言页面）、宣传视频与站点图标，只保留游戏运行所需文件与游戏内图鉴使用的 102 张配图。
- 页面标题与分享卡片文案按镜像重写；游戏本体代码除上述路径与分析脚本外未改动。

游戏不读取任何外部服务，存档保存在浏览器本地（IndexedDB / localStorage）：小镇、设置与「我的小镇」都只留在你的设备上。

**许可概要**

- 游戏代码：MIT，版权 © 2026 Derek Yao and contributors，见 `LICENSE`。
- three.js：MIT，版权 © 2010-2026 three.js authors，见 `licenses/three.txt`。
- 音乐（`music/little-city-piano*.mp3`）与全部画面、音效：由原作者随游戏发布，版权归 Derek Yao 所有。
- 图鉴配图（`guide/*.webp`）：来自原作公开站点，版权归 Derek Yao 所有。

所有代码、美术、文字与音乐的权利归原作者所有。汉化（沿用官方中文文案）与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
