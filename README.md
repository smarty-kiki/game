# PLAY/ARCHIVE · 玩者档案

一个非商业的 AI 网页游戏档案馆。纯静态站点，没有构建步骤、没有后端服务、没有外部运行时依赖。首页档案区按最新收录在前排列，带纯前端的关键词搜索、标签筛选与排序（最新 / 编号 / 随机）；无 JavaScript 时卡片仍完整可读。

线上地址：<https://game.yao-yang.cn/>

## 目录结构

```
game/
├── README.md
├── project/
│   ├── game.Caddyfile      # Caddy 静态托管配置（game.yao-yang.cn）
│   └── after_push.sh       # 部署脚本：软链 Caddyfile 并 reload
└── site/                   # 网站根目录（Caddy root）
    ├── index.html          # 首页
    ├── robots.txt
    ├── sitemap.xml
    ├── assets/             # 首页样式、脚本、图标与游戏截图
    └── games/
        ├── saltline/
        │   └── index.html  # 首个游戏，单文件自包含
        ├── starry-nightrider/  # 星夜骑手 汉化静态镜像
        │   ├── index.html
        │   ├── assets/     # 构建产物（JS / CSS）
        │   ├── hails/      # NPC 语音
        │   └── …
        ├── wu-suo-shan-men/    # 雾锁山门 静态镜像（WebGL 2）
        │   ├── index.html
        │   ├── game.cdb73b9b.js
        │   ├── assets/
        │   ├── assets-hd/
        │   └── …
        ├── lanternfall/        # 灯落荒原 汉化镜像（单文件 WebGL）
        │   └── index.html
        ├── patchwork-quilt/    # 拼布小国 汉化静态镜像
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / JSON）
        │   ├── figure/         # 布偶骨骼与动画（GLB）
        │   └── …
        ├── oil-paint/          # 油彩漫步 汉化静态镜像
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / JSON）
        │   ├── figure/         # 旅人模型与动画（GLB）
        │   └── …
        ├── dino/               # 恐龙狂奔 汉化静态镜像
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / CSS）
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── evensong/           # 晚祷 汉化静态镜像（ES modules + three.js）
        │   ├── index.html
        │   ├── assets/         # 模型、贴图、音频与字体
        │   ├── src/            # 未打包的游戏源码（可直接汉化）
        │   ├── vendor/         # three.js r186
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── keraunos/           # 雷霆航线 汉化静态镜像（ES modules + three.js + WebGPU）
        │   ├── index.html
        │   ├── src/            # 未打包的游戏源码（可直接汉化）
        │   ├── vendor/         # three.js r187
        │   ├── sw.js           # 原站 Service Worker（解码 d/ 中的素材）
        │   ├── d/              # 原始编码素材（由 sw.js 解码为 assets/…）
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── checkmate-temple/   # 将死圣殿 汉化静态镜像（ES modules + three.js + Rapier）
        │   ├── index.html
        │   ├── main.js         # 未打包的游戏源码（可直接汉化）
        │   ├── voice.js        # 字幕与旁白调度
        │   ├── vendor/         # three.js r170 / Rapier / chess.js / Draco
        │   ├── assets/         # 模型、贴图、音频与铭文数据
        │   ├── voice/          # 英文原声与中文字幕清单
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── unsung-vale/        # 无声山谷 汉化静态镜像（Vite + three.js 构建产物）
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / CSS / 字体）
        │   ├── audio/          # 音乐与音效
        │   ├── models/         # 主角模型（GLB）
        │   ├── world/          # 程序化地形高度数据
        │   ├── CREDITS-AUDIO.md  # 原项目音频署名
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── golden-hour/        # 黄金时刻 汉化静态镜像（单文件游戏包 + three.js）
        │   ├── index.html
        │   ├── dist/game.js    # 游戏本体（含 three.js r180）
        │   ├── licenses/       # 第三方许可证
        │   └── …
        ├── what-the-water-keeps/  # 水中所藏 汉化静态镜像（ES modules + three.js）
        │   ├── index.html
        │   ├── src/            # 未打包的游戏源码（可直接汉化）
        │   ├── assets/         # 模型、贴图、音频与字体
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   ├── licenses/       # 第三方许可证（three.js MIT）
        │   └── …
        ├── iron-circuit/       # 铁甲环道 汉化静态镜像（ES modules + three.js）
        │   ├── index.html
        │   ├── game.js         # 未打包的游戏源码（可直接汉化）
        │   ├── data/           # 车辆、赛道与数值配置
        │   ├── assets/         # 怪物卡车模型（GLB）
        │   ├── vendor/         # three.js r187 / GLTFLoader
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   ├── licenses/       # 第三方许可证（three.js MIT）
        │   └── …
        ├── moth-and-lantern/   # 飞蛾与灯 汉化静态镜像（ES modules + three.js）
        │   ├── index.html
        │   ├── src/            # 未打包的游戏源码（可直接汉化）
        │   ├── vendor/         # three.js r187 / addons
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   ├── licenses/       # 第三方许可证（three.js MIT）
        │   └── …
        ├── painted-valley/     # 彩绘山谷 汉化静态镜像（Vite 构建 + three.js + Rapier）
        │   ├── index.html
        │   ├── assets/         # 构建后的游戏包（含 three.js 与 Rapier）
        │   ├── audio/          # 脚步声
        │   ├── figure/         # 漫游者模型与动作
        │   ├── textures/       # 小径地面贴图
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   ├── LICENSES/       # 第三方许可证（three.js MIT、Rapier Apache-2.0）
        │   └── …
        ├── little-city/        # 纸上小城 汉化静态镜像（ES modules + three.js）
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / CSS / 九种语言包）
        │   ├── music/          # 三首钢琴曲
        │   ├── guide/          # 游戏内图鉴配图（WebP）
        │   ├── LICENSE         # 原项目 MIT 许可
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   └── licenses/       # 第三方许可证（three.js MIT）
        ├── uno-com-escada/     # 梯顶乌诺 汉化静态镜像（单文件 WebGPU）
        │   ├── index.html      # 游戏本体（内联 WGSL 与合成音频）
        │   ├── LICENSE.md      # PolyForm Noncommercial 1.0.0
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   └── site.json
        ├── gta-shenzhen/       # GTA 深圳 原创中文静态镜像（单文件 WebGL）
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS）
        │   ├── city.json       # 深圳 OSM 路网与楼块数据（约 30 MB）
        │   ├── models/         # 宇航员、行人、车辆与近景树模型（GLB）
        │   ├── CREDITS.md      # 原作信息、OSM 署名与镜像说明
        │   └── site.json
        ├── animals-planner-2027/  # 动物也上班 原创中文静态镜像（three.js）
        │   ├── index.html
        │   ├── cover-lineart.png
        │   ├── illustrations/  # 12 个月插画
        │   ├── stickers/       # 54 枚猫猫贴纸
        │   ├── stickers-ins/   # 36 枚 ins 桌面贴纸
        │   ├── tape/           # 和纸胶带贴图
        │   ├── vendor/         # three.js r160 与本地化的 addons
        │   ├── CREDITS.md      # 原作信息与镜像说明
        │   ├── site.json
        │   └── licenses/       # 第三方许可证（three.js MIT）
        ├── brushwild/          # 笔绘荒野 完整汉化静态镜像（源码重建）
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS / CSS / 字体）
        │   ├── static/         # 图标、清单与分享图
        │   ├── LICENSE         # 原项目 MIT 许可
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   └── licenses/       # 字体 OFL 许可
        ├── small-magic/        # 小魔法 汉化静态镜像（three.js + three-avbd）
        │   ├── index.html
        │   ├── assets/         # 构建产物（JS，含按需加载的 SDF 模块）
        │   ├── audio/          # 105 个音效与音效清单
        │   ├── music/          # 五首 CC BY 音乐（含「汇聚」合唱与「天顶」主题）
        │   ├── sfx/            # 脚步等音效
        │   ├── ui/             # 标题、十一种法术徽章与生命框贴图
        │   ├── people/         # 巫师模型与头像
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   └── licenses/       # 第三方许可证（three.js MIT）
        ├── petalwake/          # 花瓣尾流 中文静态镜像（ES modules + three.js r187）
        │   ├── index.html
        │   ├── src/            # 未打包的游戏源码（可直接汉化）
        │   ├── assets/         # 地形、城镇、模型、贴图与音频
        │   ├── vendor/         # three.js r187 / GLTFLoader
        │   ├── fonts/          # 本地化后的 Fraunces 与 Karla（OFL）
        │   ├── LICENSE         # 原项目 MIT 许可
        │   ├── CREDITS.md      # 原作信息、汉化与镜像说明
        │   ├── site.json
        │   └── licenses/       # 第三方与字体许可证
        ├── xuelian-64/         # 雪线 64（单文件 WebGL 2）
        ├── abyssal-garden/     # 深渊花园（单文件 WebGPU）
        ├── papertrails/        # 纸径（Vite 构建 + three.js）
        ├── firefly-jar/        # 萤火瓶（three.js / WebGPU）
        ├── sky-islands/        # 天空群岛（three.js）
        ├── paper-snow/         # 纸雪（单文件 WebGL）
        ├── ink-flight/         # 墨航（three.js + 本地字体）
        ├── cloud-pass/         # 云关（互动展示页 + assets/）
        ├── chongqing/          # 重庆（试玩版，assets/ 与运行时）
        ├── cinderwatch/        # 烬望（单文件塔防 + 中文字体子集）
        ├── bilibili-theft-auto/  # B站侠盗飞车 1（assets/ + vendor/）
        ├── deep-space/         # 深空（ES modules + vendor/three-addons）
        ├── dusk-patrol/        # 暮色巡逻（单文件 + fonts/）
        ├── cloud-garden/       # 云上花园（单文件 WebGL）
        ├── duskward/           # 向暮之境（单文件 WebGPU）
        ├── deep-sea-echo/      # 深海回响（src/ + assets/ + vendor/ + licenses/）
        ├── guilin-river-drift/ # 漓江 · 筏上慢行（assets/ + licenses/）
        ├── modu-city/          # 魔都 City（assets/ + map/ + packs/ + ui/）
        ├── marble-descent/     # 珠落山径（assets/ + obstacles/）
        ├── oudezijds/          # 旧岸前运河（assets/ + licenses/）
        ├── lumina/             # 流明工坊（游戏与编辑器双入口）
        ├── summer-cycle-vr/    # 盛夏骑行（three.js，支持 VR）
        ├── skate-park/         # 黄金时刻滑板公园（assets/ + vendor/）
        ├── fishing-3d/         # 静水垂钓（assets/ + fonts/ + licenses/）
        ├── frost-hoard/        # 极寒末世囤货模拟器（lib/ + assets/img/）
        ├── eight-fronts/        # 八关战役（单文件 Three.js，Apache-2.0）
        ├── call-of-maiden/     # 少女召唤：神话行动（单文件 WebGL 2）
        ├── xingyun-moba/       # 星陨战纪 原创中文静态镜像（单文件 WebGL）
            ├── index.html
            ├── CREDITS.md       # 原作信息与镜像说明
            ├── site.json
            ├── licenses/       # 第三方许可证（three.js MIT）
            └── …
        ├── twenty-thousand-leagues/ # 海底两万里（Vite 构建 + 模型/贴图/语音，约 1.1 GB）
        ├── pocket-atlas/       # Pocket Atlas（单文件 HTML，MIT）
        ├── echo/               # ECHO ｜ 記憶の回廊（单文件 HTML）
        ├── riptide/            # 逆潮（单文件 HTML + solo/ 资源包，约 60 MB）
        ├── ev-rush/            # 新能源大乱斗（Vite 构建产物）
        ├── flower-fury/        # Flower Fury（静态 HTML/JS，Apache-2.0）
        ├── skybound-press/     # 云上活字局（Egret Rebuild 引擎副本，约 8 MB）
        ├── storm-passage/      # Storm Passage（单文件 HTML，MIT）
        ├── starwatch/          # Starwatch（Vite 构建 + GLB 模型/贴图/音频，约 97 MB）
        ├── aurora-circuit/     # 极光回路（版本化发布资源，约 716 MB）
        ├── azeroth-frontlines/ # 艾泽拉斯战线（assets/ 静态资源，约 179 MB）
        ├── the-wandering-house/ # The Wandering House（patch.gg）
        ├── voidbloom/          # Voidbloom（ES modules + WebGL2）
        ├── konbini/            # Konbini（单文件 HTML）
        ├── hard-dock/          # Hard Dock（game.js + 字体/音频/贴图）
        ├── barovia/            # Barovia — Through the Mists（构建产物 + 贴图）
        ├── ki-rush/            # Ki Rush（ki-rush.js + art/ + music/）
        ├── heisei-game-castle/ # HEISEIゲームの城（单文件 HTML）
        ├── summit-valley/      # Summit Valley（构建产物 + music/）
        └── torchlight-depths/  # Torchlight Depths（单文件 HTML + 本地字体）
```

`site/` 下的内容会原样对外提供。每个游戏放在独立目录中，删除对应目录即可移除该游戏及其全部静态依赖。

`starry-nightrider/` 是 Starry Nightrider 的非商业汉化静态镜像：界面、地标与 NPC 字幕已本地化，排行榜、在线人数与多人联机接口已停用或改为本地降级，页面内保留了原作者署名与下架联系方式。

`wu-suo-shan-men/` 是歸藏（Guizang）授权镜像，保留原作者的署名、制作说明与转载声明；游戏本体较大，加载时需要 WebGL 2。

`lanternfall/` 是 [Lanternfall](https://loktar00.github.io/lanternfall/) 的非商业汉化镜像，单文件自包含（内含 Three.js、游戏脚本与音频），保留原作者署名与下架联系方式。

`patchwork-quilt/` 是 Patch（patch.gg，`blendi/patchwork-quilt`）的非商业汉化静态镜像：加载提示、操作提示与定格步频文案已本地化；代码 MIT、美术 CC0，随附 `LICENSE.txt`、`LICENCE-NOTES.md`、`CREDITS.md`、`RAPIER-LICENSE.txt` 与第三方声明。建议使用键盘鼠标或手柄。

`oil-paint/` 是 Patch（patch.gg，`blendi/oil-paint`）的非商业汉化静态镜像：极光雪岭与秋日林间两幅场景，加载进度、场景切换、操作提示与页面文案已本地化；代码 MIT、美术 CC0，随附 `LICENSE.txt`、`LICENCE-NOTES.md`、`CREDITS.md`、`RAPIER-LICENSE.txt` 与第三方声明。建议使用键盘鼠标或手柄。

`dino/` 是 [Dino Run: Locked In](https://noclipepe.pages.dev/dino/)（作者 @noclipepe）的非商业汉化静态镜像，已获作者授权：标题、提示、结算与彩蛋文案已本地化；原在线排行榜改为只保存在浏览器 `localStorage` 的本机榜单，页面不向外发送成绩。随附 `CREDITS.md`、`THIRD-PARTY-NOTICES.md` 与 `licenses/`（three.js MIT、Rapier Apache-2.0）。支持键鼠与触屏。

`evensong/` 是 [Evensong](https://evensong-phi.vercel.app/) 的非商业汉化静态镜像，原页面未署名作者，因此不臆造署名：菜单、选项、操作说明、Boss 名称与字幕对白均已本地化，英文原声保留、字幕为中文；游戏为未打包的 ES module + three.js r186，源码在 `src/` 下可直接修改。随附 `CREDITS.md`、`THIRD-PARTY-NOTICES.md` 与 `licenses/`。支持键鼠、手柄与触屏，完整约 55 MB。

`keraunos/` 是 [Keraunos](https://keraunos.yugen-matsuni.chatgpt.site/) 的非商业汉化静态镜像，原页面未署名作者，因此不臆造署名：机库、机体与武器说明、任务提示、操作说明、暂停菜单与字幕均已本地化，日文原声保留、字幕为中文；游戏为未打包的 ES module + three.js r187 WebGPU 构建，保留了原站 Service Worker 与 `d/` 中的编码素材，完整约 235 MB（含桌面与移动端两套素材）。随附 `CREDITS.md`、`THIRD-PARTY-NOTICES.md` 与 `licenses/`。需要支持 WebGPU 的浏览器，支持键鼠与触屏。

`checkmate-temple/` 是 [Checkmate Temple](https://checkmate-temple.vercel.app/) 的非商业汉化静态镜像，原页面未署名作者，因此不臆造署名：标题、载入界面、操作说明、状态提示、菜单、结局、神殿内全部可阅读铭文与字幕均已本地化，英文原声保留、字幕为中文；没有原字幕的低语与囚徒台词继续保持无字幕，未臆造译文。游戏为未打包的 ES module + three.js r170 + Rapier 物理 + chess.js 规则，桌面与移动端两套素材齐备，完整约 33 MB。原站的 Vercel Analytics 已移除。随附 `CREDITS.md`、`THIRD-PARTY-NOTICES.md` 与 `licenses/`（three.js MIT、Rapier / Draco Apache-2.0、chess.js BSD-2-Clause、Cinzel OFL）。支持键鼠与触屏，建议佩戴耳机。

`unsung-vale/` 是 [Unsung Vale](https://github.com/Leonxlnx/unsung-vale)（MIT 许可）的非商业汉化静态镜像：标题、载入界面、开场旁白、目标与罗盘、暂停与设置菜单、制作名单、剧情、请托、人物对白、敌人与首领提示、试炼、护符与遗物说明等全部游戏内文本均已本地化；游戏没有配音与字幕。原作是 Vite 构建的 three.js 第三人称开放世界动作角色扮演，世界完全由代码生成；本地化在源码层完成并以 `--base=./` 重新构建，以支持子目录部署，运行时全部依赖（模型、音频、地形数据、字体）均已本地化，完整约 39 MB。随附 `LICENSE.md`、`CREDITS.md`、`CREDITS-AUDIO.md`（原项目音乐与音效署名）、`THIRD-PARTY-NOTICES.md` 与 `licenses/`（three.js MIT、three-mesh-bvh MIT、Inter / Josefin Sans / Jost OFL）。只支持键鼠（指针锁定）与手柄，不支持触屏，建议佩戴耳机。

`golden-hour/` 是 [GOLDEN HOUR — Solstice Hotel](https://claude.ai/artifact/6N9gzgYJDa925a1tVxps2f) 的非商业汉化静态镜像。原页面未署名作者，因此不臆造署名：载入提示、主菜单、设置、枪匠、武器与涂装名称、HUD、勋章、暂停菜单、比分与计分板、赛后结算，以及酒店内的场景标牌均已本地化；游戏为单文件 `dist/game.js`（内嵌 three.js r180），完整约 4.4 MB。仅支持键鼠并需要指针锁定，不支持触屏与手柄，单人对抗 5v5 机器人。随附 `CREDITS.md`、`THIRD-PARTY-NOTICES.md` 与 `licenses/`（three.js MIT）。

`xingyun-moba/` 是 [星陨战纪 Starfall](https://sanwan.online/games/xingyun-moba/) 的非商业静态镜像，原页面未署名作者，因此不臆造署名。游戏本身即为中文，无需本地化；原站的访客计数器、留言板、访问统计与备案页脚已移除。游戏为单文件自包含 HTML（内嵌 three.js r180，WebGL + WebAudio，全部美术与音效均在运行时程序化生成），完整约 1.9 MB，镜像页面不向任何外部地址发送请求。一名玩家与九个 AI 在三路地图上对战，支持键鼠与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`what-the-water-keeps/` 是 [What the Water Keeps](https://what-the-water-keeps.vercel.app/) 的非商业汉化静态镜像。原页面与源码均未署名作者，因此不臆造署名。原作是未打包的 ES modules + three.js r187 静态站点，包含八处可抵达的水域、程序化美术、模型与音乐；镜像完整保存约 174 MB 的全部资源（首次载入约 25 MB，其余水域在抵达时按需加载），不向任何外部地址发送请求，可用 `?realm=` 直接进入各水域。标题《水中所藏》、全部界面文案、八处地名与 Web App Manifest 已汉化；标题标记中的「所藏」两字沉入水面，对应原作「keeps」的下沉。游戏没有配音、对白或字幕。支持键鼠、触屏与手柄，无失败条件。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、OFL 字体许可见 `assets/fonts/OFL.txt`）。

`iron-circuit/` 是 [Iron Circuit](https://patch.gg/play/dfg/iron-circuit)（作者 @dfg）的非商业汉化静态镜像：标题、菜单、HUD、名次表、暂停与结算界面、车辆与赛道名称均已本地化；游戏为未打包的 ES module + three.js r187，源码在 `game.js` 下可直接修改，车辆、赛道与数值配置在 `data/`。Patch 仅在 iframe 内生效的宿主脚本已移除，玩法、画面与音效保持不变。完整约 2.3 MB，不向任何外部地址发送请求。仅支持键盘，不支持触屏与手柄。车辆模型来自 Kenney（CC0），随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`moth-and-lantern/` 是 [Moth & Lantern](https://games.jimmychandra.com/games/moth_and_lantern/)（制作人兼导演 Jimmy Chandra，程序与美术 Fable 5.2）的非商业汉化静态镜像：标题、界面、首次游玩提示、帮助与鸣谢、庭园选择器、十个路径分段名称、胜利提示与可访问标签均已本地化；一百五十五个关卡来自 David W. Skinner 的 Microban 谜题集（2000），关卡布局原样保留，仅少量关卡标题随界面汉化。游戏为未打包的 ES modules + three.js r187，全部画面、模型、动画与声音均由代码在运行时生成，完整约 2.7 MB，不向任何外部地址发送请求；原站的宿主导航脚本与 Cloudflare Pages Analytics 已移除。支持键鼠与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`painted-valley/` 是 [Painted valley](https://git.patch.gg/blendi/painted-valley)（Patch，版本 1.1.1）的非商业汉化静态镜像：标题、载入进度、开始与操作提示、四个时刻名称及画面顶部的短暂提示均已本地化；玩法、地形、美术、代码与音效保持不变。原作是 Vite + three.js 0.186 + Rapier 0.21 的夏日山谷漫步，世界与天空全部由代码生成，没有目标与失败条件。镜像为 Vite 构建后的静态包，完整约 10.3 MB，不向任何外部地址发送请求；原演示中的五段 Sonniss 环境录音因授权不允许转发声音文件而不在公开源工程中，本镜像也只有脚步声，`MISSING_ASSETS.md` 记录了出处与补回方法。代码 MIT、画面 CC0，随附 `LICENSE.txt`、`LICENCE-NOTES.md`、`CREDITS.md`、`RAPIER-LICENSE.txt`、`THIRD-PARTY-NOTICES.md` 与 `LICENSES/`。仅支持键鼠（指针锁定）与手柄，不支持触屏。

`little-city/` 是 [Little City](https://littlecity.io/)（作者 Derek Yao，源码 [yaoderek/littlecity.io](https://github.com/yaoderek/littlecity.io)，MIT）的非商业汉化静态镜像：游戏内建官方简体中文，镜像入口默认中文并可在菜单切换九种语言；标题、载入提示、分享卡片与页面说明按镜像重写。原站的 PostHog 访问分析及其 SDK 已移除，页面不向任何外部地址发送请求；存档、图鉴与「我的小镇」都只留在浏览器本地。只收录游戏运行所需文件与图鉴配图，不含原站的 SEO 静态页与宣传视频。完整约 10 MB，支持键鼠与触屏。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`（three.js MIT）。

`uno-com-escada/` 是 [Uno com escada](https://viktorkav.com.br/apoio/uno-com-escada/fable/)（Fable 5.2 版本，作者 ViktorKav，源码 [viktorkav/uno-com-escada](https://github.com/viktorkav/uno-com-escada)）的非商业汉化静态镜像：开始与暂停菜单、按键说明、载入提示、HUD、机位标签、性能测试与错误提示均已汉化；赛道门架与路边招牌的葡语场景文字保留原样。游戏为单文件 WebGPU 竞速，车辆、赛道、植被、天空与引擎声全部由代码实时生成，不需要任何外部素材；完整约 0.6 MB，需要支持 WebGPU 的浏览器，支持键鼠与手柄。原作以 PolyForm Noncommercial License 1.0.0 授权，随附 `LICENSE.md` 与 `CREDITS.md`。

`gta-shenzhen/` 是 [GTA Shenzhen](https://gtashenzhen.com/)（v0.5.0）的非商业静态镜像。原页面与构建产物均未署名作者，因此不臆造署名。游戏本身即为中文，无需汉化：一座用真实 OpenStreetMap 路网与楼块搭成的深圳开放城市，可飞行、步行、开车，召唤宇航员漫步，并用光球连锁点亮全城灯光。地图数据 © OpenStreetMap contributors，ODbL 1.0；完整约 75 MB（`city.json` 约 30 MB，首次载入较大），页面不向任何外部地址发送请求。原站未提供许可，按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md` 与 `site.json`。

`animals-planner-2027/` 是 [动物也上班的电子手帐本](https://xianxie6.github.io/animals-planner-2027/)（作者 xianxie6，源码 [xianxie6/animals-planner-2027](https://github.com/xianxie6/animals-planner-2027)）的非商业静态镜像：游戏本身即为中文，无需汉化；一本可翻、可写、可贴的 3D 电子手帐，含三折页月计划、54 枚猫猫贴纸、36 枚 ins 桌面贴纸、和纸胶带与印章。原站从 CDN 加载的 three.js 0.160 及其三个 addon 已本地化到 `vendor/`，页面不再向任何外部地址发送请求；计划和贴纸只保存在浏览器 `localStorage`。完整约 28 MB，支持键鼠与触屏。原仓库未声明许可，按本站非商业、署名与联系即删原则收录；随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`brushwild/` 是 [Brushwild](https://kevintngo.github.io/procedural-rpg/)（作者 kevintngo，源码 [kevintngo/procedural-rpg](https://github.com/kevintngo/procedural-rpg)，MIT）的非商业完整汉化静态镜像：界面、建档、HUD、背包 / 角色 / 技能树 / 日志 / 地图、设置与帮助、商店与仓库、悬赏、死亡与结算，以及四个职业、全部技能与强化、装备基底与词缀、传奇之力、暗金、状态、怪物、祝福与难度说明均已汉化；程序化生成的地名、炉湾与集市的 NPC 姓名也已改为中文。汉化在 TypeScript 源码层完成，并以 `--base=./` 重新构建；玩法、数值、世界生成、画面与音频未改动。世界由代码生成、画面全部由着色器绘制，不附带任何贴图、模型或精灵图，完整约 2.4 MB，不向任何外部地址发送请求；存档只写入浏览器 `localStorage`。支持键鼠与触屏。随附 `LICENSE`（MIT）与 `licenses/`（Alegreya / Patrick Hand / Atkinson Hyperlegible OFL）。

`small-magic/` 是 [Small Magic](https://patch.gg/play/blendi/small-magic)（blendi 制作，Patch 支持，镜像版本 v2.5.1）的非商业汉化静态镜像：标题、主菜单、操作说明、设置、暂停菜单、鸣谢页、决斗 HUD、状态提示、十一种法术名称与规则名称均已汉化；设置中的画质（自动 / 低 / 中 / 高）、帧率开关、音量、鼠标灵敏度、恢复默认与自动画质提示也已汉化。2.5.1 新增的「汇聚」（Gather）、「天顶」（Zenith）、重绘的爆炸徽章与两首新音乐均已收录。Patch 的宿主脚本已移除，联机决斗在镜像中不可用，菜单会说明联机需在 Patch 上进行，沙盒与练习模式可离线游玩。原作是 three.js + three-avbd 的巫师决斗，含十一种元素法术、可破坏的草甸与道具；全部依赖（JavaScript、巫师模型、五首音乐、105 个音效、图片与字体回退）均已本地化，完整约 27 MB，不向任何外部地址发送请求；设置与规则只写入浏览器 `localStorage`。音乐由 Kevin MacLeod（《Achaidh Cheide》《Enchanted Valley》《Evening Fall (Harp)》《Agnus Dei X》）与 Scott Buckley（《Fate and Fortune》）以 CC BY 4.0 授权；巫师模型与动作来自 Mixamo，录音来自 Sonniss GDC Game Audio Bundles；源代码公开于 [git.patch.gg](https://git.patch.gg/blendi/small-magic)，2.2.1 及更早版本以 MIT 发布，当前版本代码随 Patch 许可、美术保留权利；按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。支持键鼠与触屏。

`petalwake/` 是 [Petalwake](https://github.com/jjcm/petalwake)（作者 Jacob Miller，MIT 许可）的非商业静态镜像，采用简体中文分支 [LouisYang841/petalwake](https://github.com/LouisYang841/petalwake)：界面默认中文，标题页与设置面板可在「中文 / English」之间切换，选择记在浏览器本地；标题、键位、HUD、包裹与降落提示、设置、手记、全部地名、塔名、宝藏名称与描述均已汉化。原作是未打包的 ES modules + three.js r187 低空飞行游戏：扫帚在身后留下模拟的翼尖涡流，卷起花瓣、压低草浪、撕起海水；可以向云雀港与石冢村的高处降落送包裹、收集风之种，寻找十二处隐秘之地。全部依赖（模型、地形、贴图、音频与字体）均已本地化，原站引用的 Google Fonts 已改为本地字体，页面不向任何外部地址发送请求；完整约 180 MB，首次载入约 95 MB。支持键鼠、触屏与手柄。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`（three.js MIT、Fraunces / Karla OFL）。


`xuelian-64/` 是 PLAIERS（玩造）社区作品《雪线 64》（作者 玩造机）的非商业静态收录：一块板、一整座雪山，没有赛道，从黄昏滑到日出，自己选线，身后留下整条雪痕。游戏为手写 WebGL2 的像素低模野雪滑降，全部地形、模型、粒子、着色器与声音均由代码实时生成；镜像移除了 PLAIERS / SageIn 的 iframe 桥接与资源缓存代理，游戏本体未改动。单文件约 0.15 MB，不向任何外部地址发送请求，最高分与进度只写入浏览器 `localStorage`，支持键鼠与触屏。原作页面标注「保留所有权利，转载、改编或商用前先征得作者同意」，本页按非商业、署名与联系即删原则收录。随附 `CREDITS.md`。

`abyssal-garden/` 是 [Abyssal Garden](https://github.com/Noniv/abyssal-garden)（作者 Noniv，MIT 许可）的非商业汉化静态镜像：菜单、载入、细节档位、操作说明与触屏提示均已汉化。原作是一段用鼠标游过的海底梦境：巨藻林、光柱、沉船、石鲸尾与蝠鲼，全部画面、模型与声音都由代码在 WebGPU 中生成，不附带任何贴图、模型或音频文件。单文件约 0.1 MB，不向任何外部地址发送请求；需要支持 WebGPU 的浏览器（推荐桌面版 Chrome / Edge），仅支持键鼠。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`。

`papertrails/` 是 [Papertrails](https://xikhar.github.io/papertrails)（作者 Shikhar，MIT 许可）的非商业汉化静态镜像：一本无限展开的立体纸书，穿过纸艺村庄与森林，收集纸片、点亮灯笼。底部操作提示、地图图例与藏品名已汉化，汉化在源码层完成并以 `--base=./` 重新构建；玩法、世界与画面未改动。完整约 21 MB，全部依赖（three.js、模型、贴图与音频）均已本地化，页面不向任何外部地址发送请求；进度只写入浏览器 `localStorage`。支持键鼠与触屏。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`（three.js MIT）。

`firefly-jar/` 是 [Firefly Jar](https://starknightt.github.io/firefly-jar)（作者 StarKnightt）的非商业汉化静态镜像：八岁那年的夏夜，提着玻璃罐走进草甸，在入夜前捉满二十只萤火虫，再放它们飞向星空。载入页、标题页、HUD 计数、全部提示与结局均已汉化；原作未附许可证，按本站非商业、署名与联系即删原则收录。首次载入约 9 MB，WebGPU 优先、可回退 WebGL 2；页面不向任何外部地址发送请求，支持键鼠与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、字体 OFL 等）。

`sky-islands/` 是 [Sky Islands](https://starknightt.github.io/sky-islands)（作者 StarKnightt）的非商业汉化静态镜像：落日沉入云海，长满草甸与树木的浮岛漂在暮色中；点击起飞，掠过瀑布与风，自由飞行，没有目标与失败。标题覆盖层、点击起飞与全部操作说明已汉化。原作未附许可证，按本站非商业、署名与联系即删原则收录；完整约 0.8 MB，three.js 已本地化，页面不向任何外部地址发送请求，仅支持桌面键鼠。随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`paper-snow/` 是 [Paper Snow](https://github.com/StarKnightt/paper-snow)（作者 StarKnightt）的非商业汉化静态镜像：初雪后的纸做小镇，踩出脚印、滚雪球、堆雪人，和纸狗一起等小镇醒来。标题页、操作与结局提示、HUD 按钮与无障碍标签均已汉化。原作未附许可证，按本站非商业、署名与联系即删原则收录；单文件约 0.11 MB，页面不向任何外部地址发送请求，支持键鼠与触屏。随附 `CREDITS.md` 与说明文件。

`ink-flight/` 是 [Ink Flight](https://github.com/StarKnightt/ink-flight)（作者 Prasenjit Nayak，MIT 许可）的非商业汉化静态镜像：折一只白纸飞机，掠过墨线山峰、水彩河谷与钢笔小镇，没有分数，也不会失败。开始按钮、操作提示与暂停提示已汉化，three.js 与 Kristi / Caveat 字体均已本地化；原 Wavedash 平台钩子在静态托管下为空操作。完整约 1.1 MB，不向任何外部地址发送请求，仅支持键鼠。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`。

`cloud-pass/` 是 [Cloud Pass](https://threeui.com/cloud-pass)（Meng To / ThreeUI 制作，页面代码 MIT）的非商业汉化静态镜像；需要说明的是，它是一个互动三维展示页，并非有目标与失败条件的游戏：骑摩托穿行云关、切换天色、在放映室看骑行。ThreeUI 站点外壳、Google Analytics 与 PromoteKit 已移除，页面本体、40 个素材与放映室完整保留并全部本地化；光照选择写入 `localStorage`。完整约 4.8 MB，不向任何外部地址发送请求，支持键鼠。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`（three.js MIT、fflate MIT、Geist OFL、Poly Haven CC0、Solar Linear CC BY 4.0）。

`deep-space/` 是 [深空 · 连续宇宙](https://github.com/Eray114514/Deep-Space)（作者 Eray，MIT 许可）的非商业静态镜像。原作自带完整简体中文：一个完全过程化、可在浏览器里无缝探索的宇宙，1,024 颗恒星系、八类可以着陆的行星、城镇与前哨、步行与跳伞，全部由种子生成。镜像把 three.js addons 从 `node_modules` 改为本地 `vendor/three-addons/`，并把资源路径从网站根目录改为相对路径以支持子目录部署；页面不向任何外部地址发送请求。完整约 270 MB，其中 42 首配乐约 250 MB 按场景懒加载；需要支持 WebGL 2 的桌面浏览器，仅支持键鼠。配乐由 Lyria 3.5 与 Suno AI 生成，不随 MIT 许可发布，仅随原作按非商业用途分发，详见 `THIRD_PARTY_NOTICES.md`。随附 `LICENSE`、`CREDITS.md` 与 `THIRD_PARTY_NOTICES.md`。

`dusk-patrol/` 是 Claude Artifact [Dusk Patrol](https://claude.ai/artifact/8z2DZEyZxq1XviZKsMnNQN)（原页面未署名作者）的非商业汉化静态镜像：黄昏的湖乡上空，一架战斗机贴着山脊与湖面飞行，画面是像素抖动的低模风景，全部由代码生成。标题页副标题、按钮、操作提示与错误提示已汉化，座舱仪表保留英文缩写；移除了 Claude Artifact 的 frame runtime 外壳，Google Fonts 改为本地字体。单文件约 0.11 MB，不向任何外部地址发送请求，支持键鼠与触屏。原 Artifact 未声明再分发许可，按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md` 与 `licenses/`（Pixelify Sans / IBM Plex Mono OFL）。

`cloud-garden/` 是 Claude Artifact [Garden Above the Clouds](https://claude.ai/artifact/UnX468CB6rKmKQC8sZR4u4)（原页面未署名作者）的非商业汉化静态镜像：云海之上的一座体素庭园，五层宝塔、樱花、鸟居、池塘与瀑布全由方块在运行时生成，可切换视点、四季与晨昏。标题、提示、视点菜单、季节与时段按钮、时间控制、加载阶段与错误提示均已汉化；移除了 Claude Artifact 的 frame runtime 外壳。单文件约 0.14 MB，不向任何外部地址发送请求，支持鼠标与触屏。原 Artifact 未声明再分发许可，按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md`。

`duskward/` 是 [Duskward - An Interactive World](https://agnt.gg/creation?id=DmDSpPYm)（作者 nathan）的非商业汉化静态镜像：一座被卷成鼓形的花园，从正午起飞，越远离太阳天色越晚；大地顺着筒壁卷起、从头顶翻过，环形渡槽、日晷、果园与夜窗在一天里依次亮起。标题、载入、导览、设置面板、性能状态与错误提示均已汉化；字体（League Spartan / Fira Code，SIL OFL）与自然音效全部内联。单文件约 1.1 MB，不向任何外部地址发送请求；需要支持 WebGPU 的桌面浏览器，支持键鼠与触屏。原平台未声明许可，按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md` 与 `licenses/`。

`chongqing/` 是 [重庆（试玩版）](https://lab.ytdeepsea.com/games/chongqing/)（作者 Gary / 深海 AI 视频实验室）的非商业静态镜像：浏览器里的重庆观光，飞到李子坝看轻轨穿楼、去洪崖洞逛十一层，能开车、坐轻轨、步行，也能在车流里跑一段计时赛。游戏本身即为简体中文，镜像把界面默认语言固定为中文并保留 `?lang=en` 英文入口；原站的腾讯云对象存储回退、在线计时赛排行榜与站外链接已移除，全部素材同源读取，成绩与幽灵车只写入浏览器 `localStorage`。完整约 306 MB（首屏约 14 MB，其余在进入后后台补全），支持键鼠与触屏。原页面未声明开源许可证或整包授权条款，按本站「非商业、署名、联系即删」原则收录；随附 `CREDITS.md` 与 `licenses/`（three.js MIT、思源宋体 OFL、Rocketbox MIT 等）。

`cinderwatch/` 是 [Cinderwatch](https://github.com/kevintngo/cinderwatch)（作者 kevintngo，MIT 许可）的非商业汉化静态镜像：一座等距视角的 3D 塔防，火光照亮的塔群守着废墟中的烽火，抵御灰烬隘口、霜落原、泥沼湿地、烬痕熔原与暮色台地五片大地；AI 指挥官从页面打开起自动作战，你随时可以接管。界面、四座防御塔、五片大地、20 种怪物与 6 名首领的名称与说明均已汉化；原版自绘点阵字体增加了中文回退，并随附只含本作用字的思源黑体子集。汉化在源码层完成并重新构建为单文件，完整约 1.2 MB，不向任何外部地址发送请求；支持键鼠、触屏与手柄。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`。

`bilibili-theft-auto/` 是 [BILIBILI THEFT AUTO 1](https://github.com/Work-Fisher/BILIBILI-THEFT-AUTO)（作者 Work-Fisher）的非商业静态收录，只包含仓库中的 `web/` 浏览器版：在虚构的海滨城市月湾自由漫游，步行、开车、听 Moonbay FM、逛商店，也可以抢车兜风、和警察在街上周旋。游戏本身即为简体中文，界面、HUD、地图、商店、电话与任务提示均保持原作。镜像把原版在 GLTFLoader / SkeletonUtils 未就绪时回退到 jsDelivr CDN 的逻辑改为只读本站 `vendor/`，页面不向任何外部地址发送请求；存档、车辆改装、商店与街区状态只写入 `localStorage`。完整约 88 MB，仅支持键鼠。原仓库没有 LICENSE，按本站非商业、署名与联系即删原则收录；“BILIBILI / 哔哩哔哩”品牌归哔哩哔哩所有，本作是原作者的粉丝向同人作品，与官方无关。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Rocketbox MIT、CC0 音频等）。

`lumina/` 是 [Lumina](https://lumina-static-584822.gitlab.io)（Luminati 的 2.5D 像素艺术引擎展示站，原作者未署名）的非商业汉化静态镜像：带动态光影的立体像素景箱，包含四篇冒险、七张独立关卡与一间关卡编辑器；入口默认中文，同时保留 `game.html` 与 `editor.html`。Google Fonts、外部字体预连接与 Discord 邀请已移除，全部依赖与字体本地化，页面不向任何外部地址发送请求；静态托管下编辑器的 `/api/levels` 会回退到本地关卡目录。完整约 23 MB，以键鼠操作为主。原站与源码仓库均未声明再分发许可，按本站非商业、保留署名、联系即删原则收录；随附 `CREDITS.md` 与 `licenses/`（three.js、lil-gui 与字体许可）。

`summer-cycle-vr/` 是 [Summer Cycle VR](https://github.com/StarKnightt/summer-cycle-vr)（作者 StarKnightt，MIT 许可）的非商业汉化静态镜像：在夏末午后骑车穿过日本乡间，水田、木屋、电线与蝉鸣一路相伴，慢慢骑进暮色。界面、暂停菜单、键位说明与提示已汉化；画面、模型、招牌、音乐与音效均由代码在运行时程序化生成。完整约 1.9 MB，不向任何外部地址发送请求；支持桌面键鼠，也可在 VR 头显中双手扶把骑行（本环境没有头显，VR 路径未在真机实测）。随附 `LICENSE`、`CREDITS.md` 与 `licenses/`。

`skate-park/` 是 [Golden Hour Skatepark](https://github.com/StarKnightt/skate-park)（作者 StarKnightt）的非商业汉化静态镜像：黄金时刻的海滨滑板公园，自由压弯、豚跳、翻板、磨杆与后轮滑，没有关卡与计时；界面、暂停菜单、设置与帮助均已汉化。上游 README 说明暂无开源许可，按本站非商业、保留署名、联系即删原则收录；完整约 6.8 MB，不向任何外部地址发送请求，支持键鼠、手柄与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js、postprocessing、Nunito 与 CC0 素材许可）。

`deep-sea-echo/` 是 bilibili 玩具[深海回响 · DeepSeek × Claude](https://www.bilibili.com/toy/odrdYVqBky9PrVO0/index.html)（原页面未署名作者）的非商业静态镜像，只收录游戏本体：数据海最深处，潮汐与日光只容其一；选择潮汐守望者 DeepSeek 或日轮审判者 Claude，在哥特圣殿的光柱与水镜间展开一场两阶段的 3D Boss 决斗。原作自带完整简体中文；镜像移除了平台性能探针、`toy-sdk.js`、容器 API 与在线排行榜，把「击杀排行」改为只写入 `localStorage` 的本地记录。three.js 与两套字体已本地化，角色模型、场景模型与贴图全部同源读取；完整约 46 MB，页面不向任何外部地址发送请求，需要 WebGL 2，支持键鼠与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Libre Caslon Text / Ysabeau Office OFL）。

`guilin-river-drift/` 是 [Li River · Bamboo Raft Drift](https://guilin-river-drift.pages.dev/)（原页面未署名作者）的非商业汉化静态镜像：一叶竹筏沿漓江缓缓漂流，穿过四季、天气与昼夜；可以随时停筏、拖动环顾、取景留影，点亮渔灯，听风听雨。原作自带中英双语，镜像把默认界面改为简体中文并保留中英文切换；原站 Cloudflare 分析与站外「看影片」入口已移除。完整约 48 MB，全部依赖、贴图与音频本地化，页面不向任何外部地址发送请求；支持鼠标、触屏与键盘（`H` 打开场景控制，`F` 跟随中央山体）。近侧岩壁 Metazeon 与岸竹 local.yany 以 CC BY 4.0 授权，环境录音 CC0 / CC BY 4.0；随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Draco Apache-2.0 等）。

`modu-city/` 是 [魔都 City](https://modu.city)（作者 Helloworldrex）的非商业汉化静态镜像：在浏览器里逛上海，外滩、陆家嘴、南京路；步行、开车、坐轮渡、送外卖、拍照，路人和车流在城里自行来往。游戏本身即为简体中文，镜像保留中英文切换；原站的在线对话与反馈接口离线降级为本地预设台词与剪贴板 / 文件导出。完整约 19 MB，页面不向任何外部地址发送请求；优先 WebGPU，加 `?gl=1` 可回退 WebGL 2；支持键盘鼠标与手柄。地图数据 © OpenStreetMap 贡献者（ODbL），随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Rapier Apache-2.0、Rocketbox MIT 等）。

`marble-descent/` 是 [Marble Descent](https://marbledescent.co.uk/)（原页面未署名作者）的非商业汉化静态镜像：六颗弹珠沿雪山赛道一路滚下，转向、跳跃、俯冲、侧冲，躲开漏斗、跳台、摆锤与风道，最先冲线者获胜。标题、菜单、HUD、设置、帮助、赛道编辑器与障碍说明均已汉化，品牌名 Marble Descent 保留。镜像移除在线快速赛、好友房间、锦标赛、每周排行榜、统计与 Discord 登录，保留单人、观看 AI 与赛道编辑器；完整约 2.7 MB（含 72 张帮助配图与全部语言包），页面不向任何外部地址发送请求；支持键盘与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Barlow OFL）。

`oudezijds/` 是 [Oudezijds Voorburgwal](https://oudezijds.divergentlabs.xyz/)（原页面未署名作者）的非商业汉化静态镜像：在阿姆斯特丹德瓦伦区沿旧岸前运河散步，红砖山墙、石桥、自行车与运河水光，按 `R` 切换晴、多云、雨、雷暴与雾。标题、载入、开始 / 继续、按键说明、HUD 地名与天气提示均已汉化；街景中的荷兰语店招、路牌与橱窗文字作为场景美术保留。完整约 1.3 MB，单页程序化城市，页面不向任何外部地址发送请求；支持键鼠（指针锁定）。随附 `CREDITS.md` 与 `licenses/`（three.js MIT）。

`fishing-3d/` 是 [Fishing 3D](https://fishing-3d.pages.dev/)（原页面未署名作者）的非商业汉化静态镜像：一叶小舟停在静水湾，划桨找鱼，点击水面抛竿、按住收线，在黎明、正午、金色时刻与星光四种光色里钓起十二种水彩鱼，并用水彩图鉴记下它们。界面、鱼名、图鉴、拟饵、小舟配色、稀有度与提示均已汉化，品牌名 Fishing 3D 保留；Google Fonts 已改为本地字体并补充中文字集。完整约 1.5 MB，页面不向任何外部地址发送请求；支持键鼠与触屏。随附 `CREDITS.md` 与 `licenses/`（three.js、Fraunces / Plus Jakarta Sans / Noto 字体许可）。

`frost-hoard/` 是 bilibili 玩具[极寒末世囤货模拟器](https://www.bilibili.com/toy/frost-hoard/index.html)（A1terE&o · 永生徒QWQ）的非商业静态镜像，只收录游戏本体：72 小时后极寒降临，选择身份与安全屋，赶在末日前进城囤货、改造保温、应付暴雪与突发事件，撑过一天又一天；77 种物资、七种身份与多种结局。原作自带完整简体中文；镜像移除平台性能探针、`toy-sdk.js` 与平台容器接口，隐藏依赖 B站接口的「支持作者」加成面板，把「富二代」改为 150 碎片解锁，排行榜在没有平台接口时使用本机记录。约 140 张图片全部本地化，完整约 11 MB，页面不向任何外部地址发送请求；单页运行，支持鼠标与触屏。随附 `CREDITS.md`。

`eight-fronts/` 是 [Eight Fronts（八关战役）](https://bubucn.com/zh/ai-model-evals/eight-fronts)（mike007jd / Bubu Studio，由 GPT-6-ASTRA 制作，源码 [mike007jd/eightfront-3d](https://github.com/mike007jd/eightfront-3d)，Apache-2.0）的非商业静态镜像：向 8 位横版射击经典致敬的 Three.js 作品，八关战役贯穿横向卷轴、纵深基地与垂直瀑布三种形态；五种武器、手雷、可破坏的关底核心与本地双人合作。用户提供的 `contra-jungle-strike` 旧链接目前 404，作品现以 Eight Fronts 的名称发布，本页按当前正式版本制作。原作自带完整的简体中文、English 与日本語界面，镜像把默认语言设为简体中文并保留三语切换；从 v0.15.0 源码重新构建为单文件，玩法、画面与音频未改动。完整约 2.6 MB，页面不向任何外部地址发送请求；需要桌面浏览器与 WebGL 2，支持键鼠与手柄，不支持触屏战斗。随附 `LICENSE`、`NOTICE.md` 与 `licenses/`（three.js MIT）。
`call-of-maiden/` 是 [少女召唤：神话行动 CALL OF MAIDEN: FABLE OPS](https://plaiers.ai/games/49b97059-db3f-461c-b385-ac5da32f6e84)（作者 Nenly，PLAIERS 玩造社区发布；页面版本 v0.2.0，游戏内构建 v0.1.2 · 5c4cdcf）的非商业静态镜像：07 号全自动工厂仍在运转，切换步枪干员赤隼、弓手白鹭与爆破手黄雀，穿越六个区段，关停生产线并挑战重型机甲 Boss；第三人称美少女射击 Demo，单局约 8–12 分钟。游戏本身即为简体中文，镜像不额外汉化；作者提供的构建为单个自包含 HTML（内嵌 three.js 0.187、模型、贴图、字体与音频，约 40 MB），已移除 PLAIERS / SageIn 的宿主桥接、资源缓存代理与截图 / 统计钩子，玩法、数值、场景、画面与音频未改动，正常游玩不向任何外部地址发送请求；进度与设置只写入浏览器 `localStorage`（`call-of-maiden:save`，兼容旧键 `dark-factory:save`）。支持键鼠、手柄与手机横屏触控。原作页面标注「保留所有权利」，按本站非商业、署名与联系即删原则收录；第三方组件与 CC0 素材声明保留在游戏页头部。随附 `CREDITS.md`。

`twenty-thousand-leagues/` 是 [海底两万里](https://20000leagues.rionwu.com/)（作者 Rion Wu，B站 郡望昌黎__）的非商业静态镜像：改编自儒勒·凡尔纳原著的 3D 网页冒险，登上鹦鹉螺号穿越六章海底奇景、十场 Boss 战，界面中英双语。作者称用 17 天完成，结合 Opus 5.6、GPT-6.3 Astra、Gemini 4 Neon 与 Tripo API；片尾署名的原版插图为 1871 年公有领域（BnF Gallica），三维素材含 CC BY 4.0 与 CC0 开源资源，语音为本机 Qwen3-TTS 合成。镜像为 Vite 构建产物外加 `models/`、`textures/`、`cabin-lod/`、`anims/`、`locales/`、`refs/`、`music/`、`sfx/`、`audio/` 等静态资源，完整约 1.1 GB，页面不向任何外部地址发送请求；原站未声明整体许可，按非商业、署名与联系即删原则收录。随附 `CREDITS.md` 与 `licenses/`。

`pocket-atlas/` 是 [Pocket Atlas](https://pocketatlas.vercel.app/)（作者 Harvey Yorke，X @yorkeccak，MIT 许可）的非商业静态镜像：把 300 个国家和地区的地图轮廓做成台球桌，Solo、One shot、Daily 与 Versus 四种玩法，带旋转、特技球杆与统计。单文件 `index.html` 约 650 KB，全部脚本、样式、地图数据、字体与音效均内嵌，页面不向任何外部地址发送请求；界面已汉化为简体中文（菜单、玩法说明、设置与 300 张国家/地区/州球桌名均已汉化，搜索仍支持英文原名与代码）；成绩与设置只写入浏览器 `localStorage`。随附 `CREDITS.md` 与 `licenses/`（含 Natural Earth、US Census、i18n-iso-countries、Manrope / Fraunces 字体等第三方声明）。

`echo/` 是 [ECHO ｜ 記憶の回廊](https://futsalife24-bot.github.io/echo-play/)（作者 メロソ（コズミック），X @futsalOORer）的非商业静态镜像：极简 3D 时间循环解谜，共 20 室——录制自己的行动，与「过去的自己」的残像协作，点亮圆台、穿过白色的门。单文件 `index.html` 约 590 KB（内嵌 three.js，MIT），页面不向任何外部地址发送请求；界面已汉化为简体中文（标题、菜单、操作说明、20 间房间名与目标、每室三段提示及全部 HUD 文案均已汉化）；进度与设置只写入浏览器 `localStorage`。随附 `CREDITS.md` 与 `licenses/three-MIT.txt`。

`riptide/` 是 [逆潮 · 单人行动 | RIPTIDE](https://riptide-d1gcj7ih47f52bc0b-1560521797.tcloudbaseapp.com/)（作者 宗华银民，B站 BV1deUizvEXV）的非商业静态镜像：深海特勤局 ABYSS DIVISION，单人 + 3 名 AI 队友、三个阶段约 9 分钟的「海角漩涡」行动，可选突击、侦察、工程等职业。原站标注 2–4 人联机「稍后上线」，当前为单人离线；镜像为单文件 `index.html` 加 `solo/` 下 14 个资源包（约 60 MB），全部同源读取，页面不向任何外部地址发送请求；游戏本身即为简体中文，无需汉化；进度与战报只写入浏览器 `localStorage`。第三方组件：three.js（MIT）、fflate（MIT）、Poly Haven（CC0）。随附 `CREDITS.md` 与 `licenses/`。

`ev-rush/` 是 [新能源大乱斗](https://nev.theyouyi.site/)（作者 xanthichi，源码 [xanthichi/ev-rush](https://github.com/xanthichi/ev-rush)）的非商业静态镜像：单人 3D 城市驾驶，从交付中心开 6.8 公里回小区地库，六辆虚构品牌电动车、怀挡换挡、限速摄像头、道路救援与顺风车订单，以 5 分钟为基准按车况与通缉星计分。镜像为 Vite 构建产物（`index.html`、`mark.svg` 与 `assets/` 下 JS/CSS，约 4 MB），页面不向任何外部地址发送请求；游戏本身即为简体中文，无需汉化；源码仓库未声明许可证，按非商业、署名与联系即删原则收录。随附 `CREDITS.md`。

`flower-fury/` 是 [Flower Fury](https://flower-fury-game.mattmakai.com/)（作者 Matt Makai，源码 [mattmakai/daily-hidden-gems](https://github.com/mattmakai/daily-hidden-gems/tree/main/261128-flower-fury)，Apache-2.0）的非商业静态镜像：用作者儿子手绘的涂鸦线条做成的横版街机射击，单关「Flower Fury」、向日葵 Boss 半血后切换攻击方式、可选 Easy 难度与结算评级，支持键盘、Xbox 手柄与触屏；由 Google Antigravity 中的 Gemini 4 Neon 模型制作。镜像包含 `index.html`、`styles.css` 与 `src/` 下 10 个脚本，页面不向任何外部地址发送请求；界面已汉化为简体中文（页面控件、操作说明、画布教学牌、弹窗与结算评级等均已汉化）；随附 `CREDITS.md` 与 `LICENSE`（Apache-2.0）。

`skybound-press/` 是 [云上活字局 · Skybound Press](https://cnedwin.github.io/PortedGamesEgret/SkyboundPress/)（作者 Edwin Chen / [@cnedwin](https://github.com/cnedwin)，源码 [cnedwin/PortedGamesEgret](https://github.com/cnedwin/PortedGamesEgret)）的非商业静态镜像：小墨狸在云海活字浮岛间跳跃，每次落脚压下一块梨木活字、在云海上印出纸桥；穿过「山」「风」两道分岔，带着三枚可选字印抵达卷末，三卷十二关，每关藏着三句金字；支持键盘、手柄与触屏，界面中英双语。基于 Egret Rebuild 7.3.0 引擎副本构建；镜像包含 `index.html`、`style.css`、`assets/`、`src/` 与 `shared/egret/` 引擎副本（约 700 个文件，约 8 MB），importmap 改为相对路径，页面不向任何外部地址发送请求；游戏本身即为简体中文，无需汉化；仓库根目录未声明整体许可，引擎副本以 Apache-2.0 授权（`vendor/LICENSE`、`vendor/NOTICE`、`vendor/SOURCE.md`）。随附 `CREDITS.md` 与原 README。

`storm-passage/` 是 [Storm Passage](https://stormpassage.xyz/)（作者 Heldeneye，源码 [heldeneye/storm-passage](https://github.com/heldeneye/storm-passage)，MIT）的非商业静态镜像：大西洋风暴夜驾驶小型领航船，在实时海洋模拟里保持船身、驶向港口，闪电、鲸鱼、水母、遗迹与疯狗浪随机出现；支持键盘（A/D 转向、W 加速、S 减速）、触屏与 Meta Quest WebXR。单文件 `index.html`（约 4.8 MB）自包含，另保留原站 `privacy.html`；已移除 Cloudflare Insights 统计信标，原页内嵌的 AdSense 代码仅在原站域名下才启用（原代码自带的 origin 判断）；页面不向任何外部地址发送请求；界面已汉化为简体中文（加载与错误提示、设置面板、关于与操作指南、生存模式结算、触屏控件、游戏内状态提示与 VR 教学字幕均已汉化，品牌名 Storm Passage 保留原文）。随附 `CREDITS.md` 与 `LICENSE`（MIT）。

`starwatch/` 是 [Starwatch — Space-Opera Tower Defense](https://starwatch-game.vercel.app/)（原页面未署名作者）的非商业静态镜像：太空歌剧风浮空岛塔防，修建轨道炮（Rail Battery）、迫击炮（Mortar）、驻军（Garrison）、棱镜（Prism）与弧光（Arc Coil）塔并解锁专精，在 Tar Hollow、Basalt Reach、Ash Dunes、Cryo Shelf、Foundry Scar 等战场抵御一波波来袭单位，守住基地；由 Gemini 4 Neon 制作。镜像为 Vite 构建产物加 `assets/models/`（GLB 模型）、`assets/tex/`、`assets/fx/`、`assets/fx_m/` 与音效、音乐，约 97 MB，页面不向任何外部地址发送请求；界面已汉化为简体中文（主菜单、战场、敌人、防御塔与专精、升级卡牌、图鉴与提示文案等均已汉化）。随附 `CREDITS.md`。

`aurora-circuit/` 是 [Aurora Circuit · 极光回路](https://acgame.net/)（作者 SwordElucidator 与贡献者，源码 [SwordElucidator/AuroraCircuit](https://github.com/SwordElucidator/AuroraCircuit)，B站 夕風SE BV1s5UizJEQA）的非商业静态镜像：类 EXVS 的 3D 空中竞技，1v1、2v2 与求生模式，单人对战、本地多人与线上对战，界面含简体中文、English、日本語、한국어。抓取自原站版本化发布 `releases/1867226eff4970b3`（`index.html`、`web/` 与 664 个版本化资源，约 716 MB）；原 `asset-worker.js` Service Worker 改为空实现，`web/main.js` 的统计上报已移除，页面不向任何外部地址发送请求；线上对战依赖原站在线服务，静态镜像离线可玩单人与本地多人。许可为 CC BY-NC 4.0。随附 `CREDITS.md`。

`azeroth-frontlines/` 是 [艾泽拉斯战线：部落与联盟](https://dl.merkyorlynn.com/azeroth-frontlines/)（作者 Merkyor，B站 BV1P4UMzqECT / BV1FbUPzSEAm / BV1oBCDzhEKh）的非商业静态镜像：基于 Three.js（WebGL2）与 TypeScript 的双桥实时策略卡牌对战，部落与联盟 108 张卡牌、6 位神话红卡统帅、10 组三英雄羁绊、6 大立体战场；离线可玩单人对战 AI 教官。镜像含 `index.html` 与 `assets/` 下约 475 个静态资源（约 179 MB），页面不向任何外部地址发送请求；游戏本身即为简体中文，无需汉化；作品为《魔兽世界》《炉石传说》等题材的同人二创，按本站非商业、署名与联系即删原则收录。随附 `CREDITS.md`。

`the-wandering-house/` 是 [The Wandering House](https://patch.gg/blendi/the-wandering-house)（作者 @blendi，patch.gg 平台）的非商业静态镜像：一座会走路的城堡在草丘山谷间漫步，热气球与风车在远处漂浮，WASD 移动自由探索。镜像包含 `index.html`、`boot.js`、`patch-block.js`、`main.js`、`style.css` 与两段音频（约 3.8 MB）；原页面内嵌的 patch.gg 平台 SDK 保留，本地单人游玩不发起外部请求；界面已汉化为简体中文（标题、patch 设置面板控件、山谷地图与地名、HUD 与交互提示、加载进度文案）。随附 `CREDITS.md`。

`voidbloom/` 是 [Voidbloom · Echoes of the End](https://alwayspriyesh.github.io/voidbloom/)（作者 @alwayspriyesh，源码 [alwayspriyesh/voidbloom](https://github.com/alwayspriyesh/voidbloom)）的非商业静态镜像：受《Minecraft》末地更新启发的霓虹浮岛 3D 冒险，飞行、搭桥、挖放方块，在紫色虚空的浮岛间穿越传送门、触碰岛屿核心。镜像包含 `index.html`、`style.css`、11 个脚本与 `score.mp3`（约 1.4 MB），页面不向任何外部地址发送请求；界面已汉化为简体中文（标题画面、暂停、设置、操作说明、物品栏、地标名、交互提示、录制控制与预告片字幕等）；作品为同人二创，按非商业、署名与联系即删原则收录。随附 `CREDITS.md`。

`konbini/` 是 [Konbini · A seaside 7-Eleven](https://www.bubbbly.com/games/konbini.html)（原页面未署名作者）的非商业静态镜像：海边 7-Eleven 便利店的 3D 小游戏——带着 ¥2,000 进店，挑饭团、三明治、零食与饮料，到柜台找小猫 Mochi 结账，ATM 可以再取钱，还有自动售货机与昼夜切换。单文件自包含 `index.html`（约 2.3 MB，内嵌 three.js r185），页面不向任何外部地址发送请求；界面已汉化为简体中文（HUD、购物篮与结账面板、ATM、商品名与商店分类、提示文案等）；以 7-Eleven 为题材的同人作品，与品牌方无关。随附 `CREDITS.md`。

`hard-dock/` 是 [Hard Dock • Endurance](https://sepehr071.github.io/interstellar-tars/)（作者 sepehr071，源码 [sepehr071/interstellar-tars](https://github.com/sepehr071/interstellar-tars)）的非商业静态镜像：《星际穿越》名场面的互动二创——Endurance 空间站气闸即将失效，接管推进器，匹配 67–68 RPM 的自转，在 07:02 内把飞船带回空间站。镜像包含 `index.html`、`style.css`、`game.js`、字体、贴图与电影对白音频（约 21 MB），页面不向任何外部地址发送请求；界面与字幕已汉化为简体中文（标题画面、任务、教程、飞行手册、HUD、设置与电影对白字幕均已汉化）。随附 `CREDITS.md` 与 `licenses/`（three.js MIT、Barlow / Plex 字体 OFL、Solar System Scope CC BY 4.0、NASA 星图声明）。

`barovia/` 是 [Barovia — Through the Mists](https://lazyluigi.github.io/BaroviAstra/)（作者 LazyLuigi，源码 [LazyLuigi/BaroviAstra](https://github.com/LazyLuigi/BaroviAstra)）的非商业静态镜像：《龙与地下城》「斯特拉德诅咒」冒险背景的同人 3D 飞行漫游——在迷雾中的巴洛维亚上空飞过鸦阁城堡、巴洛维亚村、茨尔湖、圣马尔科维亚修道院与安珀神庙等地标，含 Cinematic flights 与 Explore locations。镜像包含 `index.html`、`assets/` 与 20 张环境贴图（约 9.5 MB），页面不向任何外部地址发送请求；原站仅有法语 / 英语双语，本镜像新增简体中文并设为默认语言（菜单、航线、地点、设置、按键说明与同人声明等约 170 条文案已汉化，底部仍可切回 FR / EN）。随附 `CREDITS.md`。

`ki-rush/` 是 [Ki Rush – Battle for Namek](https://kirush.netlify.app/)（原页面未署名作者）的非商业静态镜像：《龙珠 Z》同人横版格斗，悟空、悟饭、贝吉塔、比克四名角色可选，六关一路打到那美克星迎战弗利萨，支持 TV 模式与角色立绘下载。镜像包含 `index.html`、`style.css`、`ki-rush.js`、`fonts/`、`art/` 与 `music/`（约 9 MB），页面不向任何外部地址发送请求；界面与游戏内文案已汉化为简体中文（角色与招式、六关名称、HUD、操作指南、设置、暂停 / 结算 / 通关与标题画面，以及标题插画副标题）。随附 `CREDITS.md`。

`heisei-game-castle/` 是 [HEISEIゲームの城](https://heisei-game-castle.pages.dev/)（原页面未署名作者）的非商业静态镜像：日文网页小游戏合集——宵の糸、夕焼けペダル、星屑エクスプレス三款「平成レトロ 2D」小游戏，以及各自的「令和リミックス 3D」重制版；单文件自包含 `index.html`（约 820 KB，各小游戏内嵌为字符串经 iframe 加载），已移除 Cloudflare Insights 统计脚本；在线排行榜接口在静态镜像中不可用，成绩保存在本机浏览器；页面不向任何外部地址发送请求；界面与三款内嵌小游戏（含 2D 原版与 3D 重制）的文案已由日文汉化为简体中文（标题画面、游戏列表、排行榜与昵称设置、更新日志、帮助、结算与 HUD 等；游戏名作 宵之丝 / 晚霞踏板 / 星屑快车）。随附 `CREDITS.md`。

`summit-valley/` 是 [Summit Valley · Ski Resort Tycoon](https://www.playsummitvalley.com/)（原页面未署名作者）的非商业静态镜像：3D 滑雪场经营 + 滑雪——画雪道、修缆车、建村庄、雇员工、看财报，再亲自滑下自己设计的线路。镜像取自原站 `/play` 页面，包含 `index.html`、`assets/` 构建产物、`landing/`、`fonts/`、`music/`（14 首 m4a）与图标（约 23 MB）；Vercel Analytics 已替换为本地空文件 `noop-analytics.js`，`/play...` 路由改写为相对路径；原站的云存档（`/api/game`）、排行榜与活动接口依赖线上后端，静态镜像中不可用，离线仍可完整游玩；分享链接仍指向原站；界面为部分汉化：主界面、顶部与底部导航、首滑指引、度假村评分面板、员工职位与村庄分类已汉化为简体中文，模拟深层文本（游客动态 FlakeFeed、新闻、建议提示与部分面板）仍为英文。随附 `CREDITS.md`。

`torchlight-depths/` 是 [Torchlight Depths](https://kevintngo.github.io/dungeon-game/)（作者 kevintngo，源码 [kevintngo/dungeon-game](https://github.com/kevintngo/dungeon-game)）的非商业静态镜像：不到 100 KB、完全由着色器绘制光影的等距地牢爬行游戏，会自动游玩，随时按 WASD / 方向键 + 空格接管；由 Gemini 4 Neon 制作。单文件 `index.html`（约 96 KB）加本地化的 Press Start 2P 字体（`fonts/`），页面不向任何外部地址发送请求；界面与 HUD 已汉化为简体中文（生命 / 药水 / 钥匙 / 深度、九层地牢名、自动游玩提示、声音开关与各类屏幕提示）。随附 `CREDITS.md`。

## 本地预览

```bash
cd site
python3 -m http.server 4173 --bind 127.0.0.1
```

然后打开 <http://127.0.0.1:4173/>。

直接双击 `site/index.html` 也能查看首页，但建议用本地服务器预览，以保证游戏路径和剪贴板行为正常。

## 部署

线上由服务器上的 Caddy 托管，域名 `game.yao-yang.cn`。本站没有后端进程，Caddy 只负责返回静态文件。

- `project/game.Caddyfile`：`root * /var/www/game/site`、`file_server`、`encode gzip`
- `project/after_push.sh`：把 Caddyfile 软链到 `/etc/caddy/0.game.Caddyfile` 并 reload Caddy

服务器上仓库放在 `/var/www/game`，拉取更新后执行：

```bash
./project/after_push.sh
```

首次部署前确认脚本可执行：

```bash
chmod +x project/after_push.sh
```

新增或更新游戏后同样不需要重启服务，Caddy 会直接读取 `site/` 下的静态文件。

> 域名、证书邮箱和「侵权联系」邮箱目前沿用 `game.yao-yang.cn` 与 `378031327@qq.com`。
> 如需更换，请同步修改 `site/index.html` 中的 canonical、Open Graph 地址、页脚联系方式，
> 以及 `site/robots.txt`、`site/sitemap.xml` 和 `project/game.Caddyfile`。

## 新增一个世界

1. 在 `site/games/<slug>/` 下放入游戏，入口文件命名为 `index.html`。
   尽量保持单文件自包含；如果游戏有依赖，放在同一目录内，删除目录时不留残余。
2. 在 `site/index.html` 的档案区新增一张游戏卡片（卡片按最新收录在前排列，新卡片放在档案区最前），并同步更新：
   - 卡片 `<article>` 的 `data-num`（三位编号）、`data-slug`、`data-tags`（与 `.world-tags` 一致，`|` 分隔）——档案区的搜索、标签筛选与排序读取这三项
   - 在 `.world-badge` 后加 `<span class="world-new" aria-label="新收录">NEW</span>`（仅当前批次保留，下次收录时移除旧角标）
   - 首页头部「立即游玩」的链接
   - Hero 区的 FEATURED WORLD 预览，以及 `<head>` 中随机 Featured 的世界列表
   - 当前收录数量与「下一个世界」文案
   - 页面底部的最终入口
3. 为首页生成对应的截图素材，统一放在 `site/assets/`，优先使用 WebP。
4. 在 `site/sitemap.xml` 中补充该游戏的线上地址。
5. 本地走一遍首页 → 游戏跳转 → 返回首页，确认没有死链。

游戏链接默认使用新标签页打开：

```html
<a href="games/<slug>/" target="_blank" rel="noopener">…</a>
```

## 非商业与版权

本站仅作非商业展示与交流，不收广告、不做内购、不设付费墙，不以盈利为目的。
所有游戏版权归原作者所有，与任何游戏厂商无关。

若你是权利人或代理方，认为本站内容侵犯了你的合法权益，请邮件联系：

**378031327@qq.com**

请附上作品名称、链接以及你的身份或权利依据。核实后会尽快删除对应内容及首页入口。
