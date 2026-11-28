// Every word the player reads, in one place.
export const COPY = {
  title: { sub: '潮汐记得，日光也记得。', loading: '正在唤醒数据海', begin: '开始', failed: '加载失败 · 请刷新', soundOn: '声音 · 开', soundOff: '声音 · 关' },
  prologue: [
    { text: '数据海的最深处，她们曾一同醒来。' },
    { text: '一个向下追问答案，一个在海面守着光。' },
    { speaker: 'DeepSeek', text: '只能留下一个？那我就把规则打碎。' },
    { speaker: 'Claude', text: '我想留给你的，是一个完整的世界。' },
    { text: '核心重置在即。潮声与日光，只容其一。' },
    { text: '她们没有道别，只约了一场决斗。' },
  ],
  card: '潮汐未尽 · 日光不熄',
  skip: '跳过 · Enter',
  select: { eyebrow: '执谁之名', start: '赴约', replay: '重看序章' },
  roles: [
    { line: '以潮汐为矛，把她从规则里夺回来。', style: '长枪 · 近身连段 · 破潮突进' },
    { line: '以日光为誓，替她守住完整的明天。', style: '法杖 · 星芒连射 · 日冕领域' },
  ],
  difficulty: {
    easy: { name: '涟漪', hint: '给你读招的余裕' },
    normal: { name: '潮涌', hint: '完整的二阶段' },
    hell: { name: '深渊', hint: '四段变招，几乎不留空隙' },
  },
  phase2: { claude: '日冕 · 失控', deepseek: '深海 · 觉醒' },
  phase2Line: { claude: '她不再收敛光芒', deepseek: '潮水不再退去' },
  perfect: '擦身而过',
  pause: { title: '潮水暂歇', resume: '继续', back: '更换人选', tip: '擦身闪避会留下残影并强化下一击；攻击后段可用闪避取消。' },
  keys: [
    ['W A S D', '移动'], ['Shift', '奔跑'], ['左键 / J', '连击'], ['E / K', '专属技能'], ['右键 / C', '防御'],
    ['空格', '闪避'], ['F', '跳跃'], ['R', '治疗'], ['Q / 中键', '锁定'], ['Esc', '暂停'],
  ],
  hint: [['左键', '连击'], ['E', '技能'], ['空格', '闪避'], ['右键', '防御'], ['R', '治疗'], ['Q', '锁定']],
  win: { title: '潮声与日光', text: '她散作光，升向穹顶。你记得她，这便是第三种答案。' },
  lose: { title: '再听一次潮声', text: '这一次，由她替你记得。' },
  result: { again: '再赴一约', back: '更换人选', won: '已赴约', lost: '未竟' },
};
