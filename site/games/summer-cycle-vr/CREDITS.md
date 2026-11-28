# 鸣谢

原作：**Summer Cycle VR** — StarKnightt — https://github.com/StarKnightt/summer-cycle-vr （MIT 许可）
线上页面：https://starknightt.github.io/summer-cycle-vr/
原作说明：本作是 StarKnightt 的桌面游戏 **Summer Cycle** 的 WebXR 坐姿改编版。

本页是 PLAY/ARCHIVE · 玩者档案 的非商业汉化静态镜像。一段骑车穿过日本乡间的手绘夏日：从午后一直骑进暮色；没有分数，也没有终点，水田、木屋、电线、蝉鸣与车铃都由代码实时生成。桌面浏览器可直接用键鼠游玩，VR 头显中可双手扶把骑行。

**汉化范围**

- 标题、载入进度与提示、暂停菜单、键位说明、下车与环顾提示、WebGL / 图形错误提示、自动画质提示均已汉化。
- VR 路径的“进入 VR”按钮、手腕菜单、手势教程、找不到手部的提示、结伴骑行的结尾卡与里程总结均已汉化。
- 界面默认简体中文；原作保留的英文品牌名 *Summer Cycle* 仍在标题与暂停页中保留，画中的日文店铺招牌按原样保留。
- 游戏没有配音与字幕；全部音效和音乐均为代码实时合成，未添加或改动任何音频。
- 玩法、数值、场景、画面与音频未改动。

**许可与署名**

- 游戏代码与全部内容：MIT，版权 © 2026 StarKnightt，见 `LICENSE`。
- 基于 three.js r186（MIT，许可见 `licenses/three.txt`）。
- 可选的 `?xremu=1` 桌面 VR 模拟路径随附 IWER 与 @iwer/devui（MIT，© Meta Platforms, Inc.），以及其打包进模拟器 UI 的 React、React DOM、Scheduler、styled-components、zustand、@pmndrs/handle、@pmndrs/pointer-events、use-sync-external-store、lucide-react（ISC）、stylis、@emotion、gl-matrix（MIT）与 webxr-layers-polyfill（Apache-2.0）等依赖；许可全文见 `licenses/`。默认的桌面与头显路径不会加载这个模拟器。
- 原作重新生成的模型、贴图、招牌与声音均为程序化内容，不附带图片、模型或音频素材。

**镜像说明**

- 完整约 1.9 MB、30 个文件；首次载入约 1.7 MB，所有资源本地提供。原页面没有分析、排行榜或平台 SDK，此镜像也未添加。
- 页面不向任何外部地址发送请求。
- 音量 / 静音偏好与 VR 自适应画质选择写入浏览器 `localStorage`；骑行本身没有进度存档。
- 操作：点击或按键开始。`W` / `↑` 蹬车，`S` / `↓` 刹车，`A D` 转向，`Shift` 冲刺，`F` 下车 / 上车，`C` 切换电影镜头，`V` 切换第一 / 第三人称，`T` 切换时段，`B` 车铃，`M` 静音，`Esc` 暂停。VR：双手扶把，转动车把转向，捏合刹车，碰铃，捏住太阳下拉，左手掌心朝自己打开手腕菜单。
- 本镜像没有 VR 头显可实测；桌面模式已在 Chrome 中验证并截图，VR 路径与 `?xremu=1` 模拟器未在真实头显中验证。原作也注明需要桌面级 GPU 与 Chromium 系浏览器。
- 界面使用系统字体（含系统中日文字体），没有下载或请求任何外部字体。

所有权利归原作者所有。汉化与镜像整理：PLAY/ARCHIVE。下架联系：378031327@qq.com。
