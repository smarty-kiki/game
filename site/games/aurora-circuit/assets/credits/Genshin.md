# 荧与蒙德野外

「名角色（同人）」收录了《原神》旅行者荧。角色模型、原始贴图、星锋剑和选角插画归原权利人所有。本包供非商业同人游玩。

模型来自玩家提供的 The Models Resource 压缩包。条目标注上传者 Jasper7438、贡献者 Adverse56。游戏保留角色本体与剑，转换了骨骼命名、运行格式和远景细节层级。选角横幅、透明全身立绘和头像用 ImageGen 重新绘制。服饰与花饰参考 Enka 缓存的原作 UI，线条、分面阴影和画幅参照本包阿米娅。[模型条目](https://models.spriters-resource.com/pc_computer/genshinimpact/asset/328739/) · [立绘](https://enka.network/ui/UI_Gacha_AvatarImg_PlayerGirl.png) · [头像](https://enka.network/ui/UI_AvatarIcon_PlayerGirl.png)

## 元素与操作

荧使用 2500 COST，耐久 1660，推进槽 239。方向以锁定目标为准。副射、特射和特格各自共用一组弹数，向两侧输入均能发动横向派生。招名与元素意象参考旅行者设定，攻击距离、控场和连段适配本作的锁定对战。[米游社观测枢 · 旅行者](https://baike.mihoyo.com/ys/obc/content/90/detail?bbs_presentation_style=no_header) · [旅行者·冰](https://baike.mihoyo.com/ys/obc/content/509226/detail?bbs_presentation_style=no_header)

| 元素 | 默认 P1 输入 | 战术用途 |
| --- | --- | --- |
| 水 | 点按 J／蓄满 J 松手 | 水纹剑每发 35 倒地值，连续命中三次倒地。喷发激流连续打出五发水弹。 |
| 风 | O／前＋O | 风涡剑推开近敌；风息激荡在目标位置牵引、多次切割。 |
| 岩 | 横＋O／后＋O | 星陨剑在命中处震开；岩潮叠嶂覆盖身周六米，迎击突进。 |
| 雷 | K／前＋K | 雷影剑扫出三道扇形雷刃；雷轰电转射出一道快雷，命中麻痹。 |
| 草 | 横＋K／后＋K | 草缘剑近距离散射飞叶；偃草若化种下草灯，反复攻击圈内敌人。 |
| 冰 | U／横＋U | 聚冰成锋打出减速长矛；栗烈寒星以四枚追踪冰晶逼对手变向。 |
| 火 | 前＋U／后＋U | 流火剑突刺命中可接 I 的普通剑术；灼火燎原抛出慢速火种，撞击后爆燃。 |

荧的日语原声由悠木碧配音，录音归《原神》原权利人所有。选角、出击、风岩雷草水技能与结算采用原神 BWIKI 的日语栏。冰火招式、挥剑和受击取自 Genshin Voice 日语 Heroine 角色包。游戏按实际发动的方向招式播放对应短句。[原神 BWIKI · 旅行者语音／荧](https://wiki.biligame.com/ys/旅行者语音/荧) · [Genshin Voice 角色包索引](https://huggingface.co/datasets/simon3000/genshin-voice/blob/main/speaker-archives/README.md)

普通格斗连续按 I 使出横切、上挑和终斩。觉醒技「风与星的旅路」依次使出风压、雷影和冰矛。

## 蒙德野外

荧的脸部明暗图、发束与服装光照遮罩取自上述角色模型包。草皮、土路、岩层与苔面，路边草花、灌木和芦苇，以及城门的砖石、瓦片与木纹图集由 ImageGen 制作。草木按地形种植，桥与门楼使用项目制作的网格。原作对照录像来自原神 BWIKI，画面来源与裁切说明见[渲染对照记录](../../media/genshin/渲染研究与对照.md)。

战场取景于果酒湖岸。可玩草坡、岩台、路旁树木、湖面和进城石桥由项目制作。天空全景用 ImageGen 绘制果酒湖、远山和午后积云，导出两档环绕图。蒙德城墙、教堂、民居及其岛岸采用 HoYoMap 收录的《原神》场景远景网格与底色图集，原作素材归米哈游所有。转换入口为 `scripts/import-mondstadt.py`，地图在本地加载内嵌贴图的 `city.glb`。[HoYoMap](https://github.com/HoYoTools/HoYoMap)两端出生点和中央土路相对平坦，侧翼可以登坡换角度或用岩台挡住射线。湖与对岸城池为远景。[《原神》官方地区介绍](https://genshin.hoyoverse.com/en/map)

《果酒湖畔的追风步》是为果酒湖岸制作的纯器乐战斗曲，旋律由 Suno V6 原创。编曲参考了《光辉的涨落》中钢琴与长笛传递短动机的写法。新版用原声吉他的反拍、指弹贝斯和轻打击乐托住钢琴与木管的问答，让主题在交战中几次回返。长版沿用同一录音的主旋律，由 Suno 续写中段。曲尾接入开头前原有的引句，再连回第一拍。选择「跟随战场」可听到 3 分 55.72 秒的纯器乐循环。[地图配乐](../packages/arknights/stages/gi_mondstadt/music.mp3) · [《蒙德战记》官方原声](https://www.youtube.com/watch?v=FYgGSFgWjBw) · [陈致逸谈蒙德战斗音乐](https://vgmonline.net/yu-pengchen/) · [《光辉的涨落》配器分析，第 55–56 页](https://taju.uniarts.fi/server/api/core/bitstreams/1be011d5-7ac1-48d3-82a7-c360435018fb/content#page=55)

荧的中、日、英、韩音库各覆盖 40 个游戏触发，共用 34 个独立片段。选人、出击等 22 个触发从原神 BWIKI 的对应语言取音，冰火招式和无词发声按四种语言各自的 Heroine 原作文件配对。26 个有词触发的字幕按原作条目核对，其中火元素使用战技、爆发各自的第十七条，冰元素使用战技第二十四条、爆发第二十条。其余 14 个触发是挥剑、受击等无词发声。逐条对应关系见 `assets/audio/dialogue/guests.json`。[旅行者语音／荧](https://wiki.biligame.com/ys/旅行者语音/荧) · [荧的冰元素语音条目](https://genshin.aza.gg/character/10000007?l=zh) · [各语言原作音频档案](https://huggingface.co/datasets/simon3000/genshin-voice)
