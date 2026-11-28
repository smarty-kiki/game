/* PLAY/ARCHIVE · Luminati 关卡编辑器简体中文界面层。
 *
 * 编辑器是预构建的英文界面，且没有内置的界面语言表。这里在 DOM 层翻译可见的静态文案、
 * 菜单、工具提示与对象目录，只改显示文字，不触碰关卡数据、输入框的值、数值或编辑器逻辑。
 * 动态出现的面板由 MutationObserver 继续翻译。关卡自身的专有名词（画布中的地名等）保持原文。
 */
(() => {
  "use strict";

  const textMap = {
    "Level Editor": "关卡编辑器",
    "File": "文件",
    "Edit": "编辑",
    "View": "视图",
    "Level": "关卡",
    "Help": "帮助",
    "Play": "试玩",
    "Play-test": "试玩",
    "Select / Move": "选择 / 移动",
    "Selecting": "选择中",
    "Paint tiles": "绘制地形",
    "Fill": "填充",
    "Rectangle": "矩形",
    "Height": "高度",
    "Stairs": "阶梯",
    "Place object": "放置物件",
    "Placing": "放置中",
    "Player start": "玩家起点",
    "Eyedropper": "取色",
    "Erase objects": "擦除物件",
    "Click an object to select it and drag it to move it. Drag empty ground to box-select. Regions: click their edge or name tag, or double-click inside.":
      "单击物件将其选中并拖动；在地面空白处拖动可框选。区域：单击边缘或名称标签，或双击内部。",
    "Snap to grid": "吸附网格",
    "Rotation": "旋转",
    "Add object": "添加物件",
    "Buildings": "建筑",
    "Nature": "自然",
    "Lights": "灯光",
    "Props": "道具",
    "Interior": "室内",
    "Structures": "结构",
    "Water": "水域",
    "Characters": "角色",
    "Markers": "标记",
    "Combat": "战斗",
    "Sky": "天空",
    "House": "房屋",
    "Windmill": "风车",
    "Well": "水井",
    "Market stall": "摊位",
    "Belfry": "钟楼",
    "Tree": "树",
    "Rock": "岩石",
    "Haystack": "干草堆",
    "Crag": "峭岩",
    "Lamppost": "路灯",
    "Wall torch": "壁火把",
    "Campfire": "篝火",
    "Point light": "点光源",
    "Fire": "火焰",
    "Bench": "长椅",
    "Barrel": "木桶",
    "Crate": "木箱",
    "Crate stack": "木箱堆",
    "Flower box": "花箱",
    "Signpost": "路牌",
    "Debris": "碎屑",
    "Monument": "纪念碑",
    "Bed": "床",
    "Table": "桌子",
    "Chair": "椅子",
    "Shelf": "架子",
    "Hearth": "壁炉",
    "Counter": "柜台",
    "Rug": "地毯",
    "Staircase": "楼梯",
    "Wardrobe": "衣柜",
    "Wall window": "墙上窗",
    "Grain sacks": "粮袋",
    "Smithy": "铁匠铺",
    "Fence": "栅栏",
    "Bridge": "桥",
    "Garland": "花环",
    "Waterfall": "瀑布",
    "Ship": "船",
    "Villager": "村民",
    "Villager (NPC)": "村民（NPC）",
    "Critters": "小动物",
    "Particle area": "粒子区域",
    "Region name": "区域名称",
    "Exit": "出口",
    "Entrance": "入口",
    "Story event": "剧情事件",
    "Story marker": "剧情标记",
    "Camera vista": "观景视角",
    "Enemy group": "敌人群",
    "Treasure chest": "宝箱",
    "Waystone": "路标石",
    "Sky dragon": "天空巨龙",
    "Cathedral": "大教堂",
    "Spire / tower": "尖塔 / 塔楼",
    "Pavilion": "亭阁",
    "Colonnade / arcade / gate": "柱廊 / 拱廊 / 门楼",
    "Villa": "别墅",
    "Halo ring": "光环",
    "Floating crystal": "浮空水晶",
    "Rune circle": "符文圈",
    "Light beam": "光柱",
    "Statue": "雕像",
    "Banner": "旗帜",
    "Planter / fountain": "花坛 / 喷泉",
    "Floating islet": "浮空小岛",
    "Gestures": "操作手势",
    "Click": "单击",
    "select": "选择",
    "Shift+click": "Shift+单击",
    "add to selection": "加入选择",
    "Ctrl+click": "Ctrl+单击",
    "toggle": "切换",
    "Drag empty space": "拖动空白处",
    "box select": "框选",
    "Drag": "拖动",
    "move (Alt: free)": "移动（Alt：自由移动）",
    "R / Shift+R": "R / Shift+R",
    "rotate ±15° (Ctrl: 90°)": "旋转 ±15°（Ctrl：90°）",
    "Arrows": "方向键",
    "nudge 0.5 (Shift: 2)": "微移 0.5（Shift：2）",
    "Del": "Del",
    "delete": "删除",
    "Ctrl+D": "Ctrl+D",
    "duplicate": "复制",
    "F": "F",
    "frame selection": "框选所选",
    "Double-click": "双击",
    "focus the object": "聚焦物件",
    "2D map": "2D 地图",
    "Wheel": "滚轮",
    "zoom": "缩放",
    "Right-drag / Space+drag": "右键拖动 / 空格+拖动",
    "pan": "平移",
    "3D view": "3D 视图",
    "Right-drag": "右键拖动",
    "orbit": "环绕",
    "Middle / Shift+right-drag": "中键 / Shift+右键拖动",
    "Space+drag": "空格+拖动",
    "Right button + WASD": "按住右键 + WASD",
    "fly": "飞行",
    "Building the 3D preview…": "正在构建 3D 预览……",
    "3D Preview": "3D 预览",
    "2D Map": "2D 地图",
    "Inspector": "检查器",
    "Outliner": "大纲",
    "Size": "尺寸",
    "Objects": "物件",
    "Lights": "灯光",
    "Villagers": "村民",
    "Water": "水域",
    "Walkable": "可通行",
    "Ready to play-test": "可以试玩",
    "Environment": "环境",
    "Start time": "起始时间",
    "The 3D preview shows the start time while its sun slider is linked (3D view bar).":
      "3D 预览跟随起始时间显示；时间滑块位于 3D 视图底栏。",
    "Weather": "天气",
    "Clear": "晴",
    "Rain": "雨",
    "Snow": "雪",
    "Frost": "霜",
    "— mixed —": "— 混合 —",
    "Water level (world units)": "水位（世界单位）",
    "Level settings…": "关卡设置……",
    "Resize…": "调整尺寸……",
    "Play-test": "试玩",
    "Select an object (V) or the player start to edit it here. Nothing is selected, so this shows the level.":
      "选择一个物件（V）或玩家起点后在这里编辑。当前未选择任何物件，因此显示关卡信息。",
    "Move the pointer over the map": "将指针移到地图上",
    "Place — click to place the chosen object · R / Shift+R rotate ±15° (Ctrl: 90°) · lines: click start & end or drag · regions: drag · Alt: no snap":
      "放置 —— 单击放置所选物件 · R / Shift+R 旋转 ±15°（Ctrl：90°）· 线：单击起点和终点或拖动 · 区域：拖动 · Alt：不吸附",
    "Select — click / Shift+click add / Ctrl+click toggle / drag empty space to box-select · drag to move (Alt: no snap) · R rotate · Del delete · Ctrl+D duplicate · arrows nudge":
      "选择 —— 单击 / Shift+单击加入 / Ctrl+单击切换 / 拖动空白处框选 · 拖动移动（Alt：不吸附）· R 旋转 · Del 删除 · Ctrl+D 复制 · 方向键微移",
    "New level…": "新建关卡……",
    "Open…": "打开……",
    "Open file from disk…": "从磁盘打开文件……",
    "Save": "保存",
    "Save as…": "另存为……",
    "Download .json": "下载 .json",
    "Undo": "撤销",
    "Redo": "重做",
    "Cut": "剪切",
    "Copy": "复制",
    "Paste": "粘贴",
    "Duplicate": "创建副本",
    "Delete": "删除",
    "Rotate +90°": "顺时针旋转 90°",
    "Rotate −90°": "逆时针旋转 90°",
    "Select all objects": "全选物件",
    "Deselect": "取消选择",
    "Find by text key…": "按文本键查找……",
    "LAYOUT": "布局",
    "3D + 2D map": "3D + 2D 地图",
    "3D only": "仅 3D",
    "2D map only": "仅 2D 地图",
    "Frame selection": "框选所选",
    "Frame level": "框选整个关卡",
    "Home": "Home",
    "SHOW": "显示",
    "Grid": "网格",
    "Textured 2D map": "纹理 2D 地图",
    "Show objects": "显示物件",
    "Show markers (areas, regions, start)": "显示标记（区域、地名、起点）",
    "Show all hidden types": "显示全部隐藏类型",
    "Story preview…": "剧情预览……",
    "3D PREVIEW": "3D 预览",
    "3D: gameplay camera": "3D：游玩镜头",
    "3D: diorama post effects": "3D：景箱后期效果",
    "3D: particles & god rays": "3D：粒子与丁达尔光",
    "Resize level…": "调整关卡尺寸……",
    "Check for problems": "检查问题",
    "Assign text keys": "分配文本键",
    "Open saved level in the game": "在游戏中打开已保存的关卡",
    "Keyboard shortcuts": "键盘快捷键",
    "Open the Emberfall demo": "打开烬落村演示",
    "All campaigns and levels": "全部冒险与关卡",
    "About the level editor": "关于关卡编辑器",
    "Emberfall": "烬落村",
    "Evermere": "永湖镇",
    "Millbrook": "磨溪村",
    "Sunhallow": "圣阳村",
    "Starfall Vale": "星落谷",
    "Gildhaven": "鎏金港",
    "Aurelis": "奥瑞利斯",
    "Brightwater Crossing": "明水渡",
    "Willowmere": "柳湖村",
    "Cinderwatch Pass": "烬望隘口",
    "Riverside Village": "河畔村庄",
    "Windmill Hill": "风车丘",
    "Tobin's Farm": "托宾农场",
    "Amberleaf Grove": "琥珀叶林",
    "Campfire Meadow": "篝火草地",
    "Emberfall Falls": "烬落瀑布",
    "Village Square": "村中广场",
    "The Ember & Oak": "烬火橡木旅店",
    "Elder's cottage": "长老的小屋",
    "Riverside house": "河畔小屋",
    "Thatched cottage": "茅草屋",
    "Woodcutter's lodge": "樵夫小屋",
    "Tobin's barn": "托宾的谷仓",
    "Elder Maren": "玛伦长老",
    "Rosalind": "罗莎琳德",
    "Bertram": "伯特伦",
    "Corporal Hale": "黑尔下士",
    "Old Tobin": "老托宾",
    "Pip": "皮普",
    "Wren": "雷恩",
    "Ottoline Quill": "奥托琳·奎尔",
    "Tools": "工具",
    "Open": "打开",
    "Close": "关闭",
    "Cancel": "取消",
    "OK": "确定",
    "Apply": "应用",
    "Add": "添加",
    "Remove": "移除",
    "Rename": "重命名",
  };

  const attrMap = {
    "Luminati Level Editor": "流明工坊关卡编辑器",
    "Unsaved changes": "有未保存的更改",
    "3D + 2D map (1)": "3D + 2D 地图（1）",
    "3D only (2)": "仅 3D（2）",
    "2D map only (3)": "仅 2D 地图（3）",
    "Tools": "工具",
    "Select / Move (V)": "选择 / 移动（V）",
    "Paint tiles (B)": "绘制地形（B）",
    "Fill (G)": "填充（G）",
    "Rectangle (U)": "矩形（U）",
    "Height (H)": "高度（H）",
    "Stairs (T)": "阶梯（T）",
    "Place object (O)": "放置物件（O）",
    "Player start (P)": "玩家起点（P）",
    "Eyedropper (I)": "取色（I）",
    "Erase objects (X)": "擦除物件（X）",
    "Tool options": "工具选项",
    "Moves and placements snap to 0.5 (or the object's own step). Hold Alt for free movement.":
      "移动和放置会吸附到 0.5（或物件自身的步长）。按住 Alt 可自由移动。",
    "3D preview": "3D 预览",
    "Preview time of day": "预览时刻",
    "Follow the level start time": "跟随关卡起始时间",
    "3D view controls": "3D 视图控制",
    "Drag to resize · double-click to reset": "拖动调整大小 · 双击重置",
    "2D map": "2D 地图",
    "Grid": "网格",
    "Textured map": "纹理地图",
    "Zoom out": "缩小",
    "Zoom in": "放大",
    "Frame level": "框选整个关卡",
    "Inspector": "检查器",
    "World height of the water surface (height level × 0.5)": "水面的世界高度（高度层 × 0.5）",
    "F5": "F5",
    "Drag to resize": "拖动调整大小",
    "Outliner": "大纲",
    "Objects of the level": "关卡的物件",
    "Filter objects…": "筛选物件……",
    "Click: collapse · Shift+click: select all of this type": "单击：折叠 · Shift+单击：选择此类型全部",
    "Player start": "玩家起点",
  };

  const weatherName = { "Clear": "晴", "Rain": "雨", "Snow": "雪", "Frost": "霜", "— mixed —": "— 混合 —" };

  const translateExact = (s) => {
    const t = s.trim();
    if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(textMap, t)) return textMap[t];
    const m = /^Hide (.+) objects in the views$/.exec(t);
    if (m) return `在视图中隐藏${textMap[m[1]] || m[1]}`;
    const opened = /^Opened “(.+)” from (.+)$/.exec(t);
    if (opened) return `已从 ${opened[2]} 打开“${textMap[opened[1]] || opened[1]}”`;
    const count = /^(\d[\d,]*) objects( · .*)?$/.exec(t);
    if (count) return `${count[1]} 个物件${count[2] || ""}`;
    const filed = /^public\/levels\/(.+)\.json$/.exec(t);
    if (filed) return s;
    return null;
  };

  const translateAttr = (s) => {
    const t = s.trim();
    if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(attrMap, t)) return attrMap[t];
    const m = /^Hide (.+) objects in the views$/.exec(t);
    if (m) return `在视图中隐藏${textMap[m[1]] || m[1]}`;
    const opened = /^Opened “(.+)” from (.+)$/.exec(t);
    if (opened) return `已从 ${opened[2]} 打开“${textMap[opened[1]] || opened[1]}”`;
    const zoom = /^2D map zoom \(100% = (\d+) px per tile\)$/.exec(t);
    if (zoom) return `2D 地图缩放（100% = 每格 ${zoom[1]} 像素）`;
    return null;
  };

  const translatedTitle = () => {
    const title = document.title;
    let m = /^(.+) — Luminati Level Editor$/.exec(title);
    if (m) return `${textMap[m[1]] || m[1]} — 流明工坊关卡编辑器`;
    m = /^Luminati Level Editor$/.exec(title);
    return m ? "流明工坊 · 关卡编辑器" : null;
  };

  const translateTextNode = (node) => {
    const v = node.nodeValue;
    const t = v.trim();
    if (!t) return;
    let out;
    const m = /^(.+) — Luminati Level Editor$/.exec(t);
    if (m) out = `${textMap[m[1]] || m[1]} — 流明工坊关卡编辑器`;
    else if (Object.prototype.hasOwnProperty.call(textMap, t)) out = textMap[t];
    else {
      const hide = /^Hide (.+) objects in the views$/.exec(t);
      const opened = /^Opened “(.+)” from (.+)$/.exec(t);
      const count = /^(\d[\d,]*) objects( · .*)?$/.exec(t);
      if (hide) out = `在视图中隐藏${textMap[hide[1]] || hide[1]}`;
      else if (opened) out = `已从 ${opened[2]} 打开“${textMap[opened[1]] || opened[1]}”`;
      else if (count) out = `${count[1]} 个物件${count[2] || ""}`;
    }
    if (out == null || out === t) return;
    const leading = v.match(/^\s*/)[0];
    const trailing = v.match(/\s*$/)[0];
    node.nodeValue = leading + out + trailing;
  };

  const translateElement = (el) => {
    if (el.nodeType === Node.TEXT_NODE) {
      translateTextNode(el);
      return;
    }
    if (el.nodeType !== Node.ELEMENT_NODE) return;
    for (const name of ["title", "aria-label", "placeholder", "alt"]) {
      const v = el.getAttribute(name);
      if (v == null) continue;
      const out = translateAttr(v);
      if (out != null) el.setAttribute(name, out);
    }
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) translateTextNode(n);
  };

  const translateTitle = () => {
    const out = translatedTitle();
    if (out && document.title !== out) document.title = out;
  };

  let queued = false;
  const run = () => {
    queued = false;
    translateElement(document.body);
    translateTitle();
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(run);
  };

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") translateElement(m.target);
      else if (m.type === "characterData") translateTextNode(m.target);
      else for (const n of m.addedNodes) translateElement(n);
    }
    schedule();
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["title", "aria-label", "placeholder", "alt"],
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
  } else {
    schedule();
  }
})();
