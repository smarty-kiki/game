# 鸣谢

原作：**Golden Hour Skatepark** — StarKnightt — https://github.com/StarKnightt/skate-park
线上页面：https://starknightt.github.io/skate-park/

本页是 PLAY/ARCHIVE · 玩者档案 的非商业汉化静态镜像。黄金时刻的海滨滑板公园：滑手 Sol 自由压弯、豚跳、翻板、磨杆与后轮滑，没有关卡与计时，只有招式和连招在夕阳里一闪而过。角色、公园、海滨小镇与滑板均由代码生成。

**汉化范围**

- 标题卡、载入提示、模式标签、操作提示、帮助页、暂停菜单、设置项、时刻名称、触摸按钮、提示气泡、图形恢复提示与报错文案均已汉化。
- 招式名称（豚跳、尖翻、跟翻、倒板、360 翻板、双桥磨、板身滑、后轮滑、摔倒等）与连招提示已汉化；`FS` / `BS` 仍作为转体方向的滑板缩写保留。
- 英文品牌名 *Golden Hour Skatepark* 在标题卡、页面元数据与 CREDITS 中保留；游戏本体数值、画面、模型、音乐与音效未改动。
- 游戏没有配音与对白，因此没有字幕；界面与提示为简体中文。

**许可与署名**

- 原作仓库与页面均未声明开源许可；README 明确写明“the game's own code and artwork carry no open-source licence for now”。本页按本站非商业、保留署名与联系即删的原则收录，版权归 StarKnightt 所有。
- 基于 three.js 0.186.1（MIT）、three-mesh-bvh 0.9.16（MIT）、postprocessing 6.39.5（Zlib）与 MeshoptDecoder（MIT，© Arseny Kapoulkine）；许可全文见 `licenses/`。
- 字体：Nunito（© 2014 The Nunito Project Authors，SIL Open Font License 1.1），已随构建本地化，许可见 `licenses/nunito-OFL.txt`。
- 声音全部来自 freesound.org 的 CC0 1.0 素材：轮子（bspiller5、CJspellsfish）、磨杆（rokenjocu、21100495）、起跳（nolimitkid）、落地（bspiller5）、板响（gerardcatala）、海浪（richardemoore）、海鸥（squashy555）、音乐（_steef）、摔倒（deleted_user_2104797）。音乐与音效已随游戏本地化。
- 贴图：ambientCG 的 Concrete 034 与 Planks 029 L（作者 Lennart Demes，CC0 1.0）。
- 摔倒、起身、待机与平衡动画片段来自 Mixamo（Adobe），按 Mixamo 许可烘焙进 `models/skater.glb` 与 `models/people.glb`；不随附原始 FBX。其余角色、公园、贴图与界面均为原作原创。
- CC0 1.0 全文见 `licenses/CC0-1.0.txt`。

**镜像说明**

- 完整约 6.8 MB、73 个文件；首次点击开始后约下载 1.9 MB，角色、公园与界面就绪，人群与声音随游戏流式载入（音乐约 2.2 MB）。所有资源本地提供。
- 页面不向任何外部地址发送请求；原页面没有分析、在线排行榜或平台 SDK，此镜像也未添加。原 Vite 构建的 `/skate-park/` 基路径已改为相对路径，可部署在任意子目录。
- 游戏设置（控制模式、音乐 / 音效、鼠标灵敏度、反转 Y、画质、是否看过的提示等）只写入浏览器 `localStorage`；PWA 的安装状态由浏览器管理。
- 支持键盘（`WASD` + `Space` + `F` + `E`，`Shift` 后轮滑，`Q` 自动滑行，`T` 切换时刻，`R` 回到起点，`C` 镜头回正，`H` 帮助，`Esc` 暂停）、标准手柄与触屏。桌面端可安装为 Web App；手机端沿用原作的 Wake Lock、触控与自适应画质逻辑。
- 原作在 README 中说明手机端只在 Chrome 的模拟环境中测试，尚未在真机全面验证；本镜像同样如此。桌面 Chrome 已验证可玩并截图。

所有权利归原作者所有。汉化与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
