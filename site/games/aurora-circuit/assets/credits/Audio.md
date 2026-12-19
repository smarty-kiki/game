# 《极光回路》原创音频

「AI 娘」原声为普通话，另配英语。豆包每种语言录制 41 句，使用火山引擎[豆包语音合成模型 2.0 · Vivi](https://docs.volcengine.com/docs/doubao-voice/tone-list-3?lang=zh)。大肥鱼每种语言录制 42 句，普通话使用 ElevenLabs Hina，英语沿用 ElevenLabs Irohauta。两人的原创台词包含四组同队和四组对阵接话。奶蛙的笑声、撞击与挥手声由本地脚本合成，和角色配音分轨播放。

八张战场的日语 OP 由 Suno 创作，游戏收录终选的完整录音。主菜单曲《星航待命》、整备选择曲《整备航线》、EX 觉醒曲《超越光速》和败北曲《余光未熄》由 ElevenLabs Music v2 生成。三首互动曲的制作提示和觉醒曲日语歌词见 [录制脚本](../../scripts/audio/interactive_bgm.py)。

| 战场 | OP |
| --- | --- |
| 白帆海洋实习场 | 白い帆の向こうへ |
| 赤砂野外观测站 | 赤砂の彼方へ |
| 极夜船坞 | 極夜の朝 |
| 月环校际竞速场 | 月の向こうへ |
| 樱庭教学区 | 走れ、春の向こうへ |
| 云海风场 | 蒼天のレゾナンス |
| 星棱天文台 | 星稜の合図 |
| 日冕能源工坊 | ふたりの空へ |

胜利结算曲《凯旋着陆》由 Suno V6 基于原版录音 `2456ac17-9747-474f-bc79-0ce982441a48` 改编。铜管和合成器一起奏出开场主题，电子底鼓、拍手和切分贝斯托住后面的应答句。游戏版长 66.66 秒，自 13.617 秒处循环 32 小节。选用录音 ID 为 `9e156e5c-1735-4583-b88c-b257600c2f38`。[试听胜利曲](../audio/victory.mp3)

平局回到菜单曲并播放战术声库的 `result_fanfare`。

2026 年 12 月的战斗拟音由 ElevenLabs Sound Effects v2 生成。17 名角色与莉莉的机甲形态各有武器和觉醒技起手录音。木梁、沙袋、船壳、铜钟与玻璃杯的 5 条共鸣素材用于打击混音。战斗拟音库共 174 个切片。大剑挥动、武器接触、刃尖触地和受击者落地分别跟随战斗事件。人体与机甲各有撞墙、弹地和倒地的录音。素材描述、缓存与混音配方见 [制作脚本](../../scripts/audio/battle_foley.py)，游戏内时间索引见 [战斗拟音库](../audio/foley/battle.json)。

新版起飞用原创的小型火箭尾流与喷口气声，莉莉机甲另有机械伸展声。普通和重落地分别使用鞋掌贴地、双脚承重的录音，雪代叠加冰刃，机甲叠加支柱压缩声。推进点火与巡航各有独立素材，连续取消会收短同一角色上一声推进。动作节奏参考了 [《星之翼》惯性移动演示](https://www.youtube.com/watch?v=xvcSHE3dgmA) 与 [EXVS2IB 惯性跳演示](https://www.youtube.com/watch?v=xATn7bFKaeM)。剪辑配方见 [机动拟音脚本](../../scripts/audio/mobility_foley.py)。

星律和诺艾尔使用旧版战斗音效。塞雷妮、沃尔塔、埃莉诺的远程攻击使用旧版，格斗与机动使用新版。其余角色使用新版，包含莉莉的两种形态及白帆港区的凛和雪代。旧版武器沿用角色包录音，共用音效按需载入 `foley/classic.mp3`，由归档母带 `scripts/audio/archive/combat.wav` 转码，沿用原始切片索引。菜单提示音来自 `tactical.mp3`。

`assets/audio/tactical.mp3` 使用 36 个 ElevenLabs Sound Effects v2 录音。`assets/audio/tactical.json` 有 43 个片段索引，含七个兼容名称。锁定、弹药、COST、命中确认与击坠使用单次提示。主射蓄力和觉醒光环分别循环播放 `charge_loop` 和 `awaken_aura_loop`。持续推进按角色形态和动作从战斗拟音库选取 `air_loop`、`ice_loop` 或 `steel_loop`，战术库的 `boost_loop` 仅在对应片段缺失时使用。

此前收录的 12 名角色共有 390 条日语台词，声线来自 ElevenLabs。Lily（`mecha_s`）在第四版中，人形和机甲共用 Pipi（`n7534fCgBXcPEM82JQYu`）。她的 36 条台词以流萤（Firefly）风格的软萌女声重录，入选母带存于 `roster_v4/mecha_s`。此前十一名角色的重配共收录 358 条，397 次录音中选用 355 条 `eleven_v4` 和三条 `eleven_v3`。铃音沿用 Kurumin 的 32 条录音。

| 角色 | 声线 |
| --- | --- |
| Lily | Lida（早期版本 Pipi） |
| Selene | Suzu |
| DeepSeek · 大肥鱼 | Irohauta |
| Eleanor | Sameno（选人许愿、战斗台词及四条专属武装呼声） |
| 由良（Yura） | Unya |
| Rin | itsuki |
| Yukino | Yuki |
| Seraphina | Kaori |
| Melody | Hina |
| Kaiden | Nayuta |
| 龙焰（Long Yan） | Azel |
| 铃音（Suzune） | Kurumin |
| 诺艾尔（Noel） | Nekonya |
| 希尔薇（Sylvie） | Amuro |
| 衡司（Meridian） | Professor Wolf |

诺艾尔、希尔薇与衡司各有 32 条 ElevenLabs v4 日语台词。三位的录音使用选角时相同的声线与设置，按选人、战斗、受击和结算分别指导表演。

角色台本与表演提示见 `scripts/audio/roster-lines.json` 和 `scripts/audio/yura-lines.json`。角色分轨在 `assets/audio/cast/`，另含 63 个武器拟音，描述见 `scripts/audio/weapon-foley.json`。由良的 34 条台词与七个专属武装拟音合入 `assets/audio/yura.wav`。武器拟音使用 ElevenLabs Sound Effects v2。

九位角色的 18 段招式呼声收录于 `assets/audio/skill-calls.mp3`。它们使用 ElevenLabs 和现役角色声线，含雪代地面缩地的轻吸气，以及铃音和弦前后分开录制的两句话。Lily 当前使用 Lida，人形与机甲共用声线，铃音使用 Kurumin。日语文本和表演提示在 `scripts/audio/skill-lines.json`。

日语街机导航员由 ElevenLabs 声线 Honoka – Clear & Composed（`5I5dvUIAoHkJi5p41hL1`）配音。`assets/audio/operator.mp3` 收录 24 条播报，覆盖选人、选图、出击、觉醒、队伍 COST、击坠、十秒倒计时与胜负平结算。24 条入选录音均使用 `eleven_v4`，通过日语识别和假名核对，未检出提示词串读、削波与静音。成品解码起音偏差中位数为 3.000 毫秒，最大 3.96875 毫秒。十个倒数片段各长 0.357 至 0.490 秒。显示文本与生成用假名台本见 `scripts/audio/operator-lines.json`。

`web/audio-dsp.js` 用 Web Audio 按战场生成环境底声和立体声脉冲响应，八张地图各用一组反射参数。武器声按距离衰减高频并送入卷积混响。角色台词和系统播报使用独立声道。战斗中的角色台词按当前音乐响度混播，系统播报、选人和结算台词会短暂压低音乐。击坠时短暂收窄音乐带宽，并由 `web/audio.js` 触发 `ko_sub_drop`。全部曲目和声库随静态版与离线单文件发布。

## 明日方舟内置包

阿米娅的术师与近卫日语语音选自《明日方舟》游戏原声，配音为黑泽朋世。切尔诺伯格的战场器乐曲《断层下的脉搏》由 Suno V6 为本图生成。[术师语音记录](https://prts.wiki/w/阿米娅/语音记录) · [近卫语音记录](https://prts.wiki/w/阿米娅(近卫)/语音记录)

当前发行版提供日语和英语配音。中文与韩语录音保留在制作档案中，图鉴仍提供四种语言的字幕。

### 阿米娅多语言原声
中文、英语和韩语沿用《明日方舟》对应干员、职业与语音编号。音频取自 [Ark-Voice](https://github.com/isHarryh/Ark-Voice)，字幕取自 [ArknightsGameData](https://github.com/Kengxxiao/ArknightsGameData) 与 [ArknightsGameData_YoStar](https://github.com/Kengxxiao/ArknightsGameData_YoStar)。逐条对应关系见 `assets/audio/dialogue/guests.json`。

### 原创角色的多语言配音
中文、英语与韩语使用 ElevenLabs，沿用日语制作档案中的角色音色和逐句表演提示。中文、英语与韩语文本维护在 `assets/audio/dialogue/translations.json`。导航员单列，雪代的纯吸气声复用既有录音。录制与音库打包使用 `scripts/audio/localized_voices.py`。
