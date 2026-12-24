// Simplified Chinese. Keys match data-i18n in the HTML; missing keys fall back to Japanese.
window.I18N_DICT = window.I18N_DICT || {};
window.I18N_DICT['zh-Hans'] = {
  // ---- shared ----
  'drive': '作品 Google Drive ↗',
  'foot.site': '作品集网站',
  'foot.copy': '© 2026 曾 俊ホウ. All rights reserved. ／ 其他公司作品的图片版权归各权利人所有',

  // ---- home: about ----
  'name.reading': 'TSANG CHUN FUNG',
  'affiliation': 'HAL 大阪 游戏学科 游戏程序专业 毕业<br>志愿成为游戏程序员',
  'me.h': '关于我',
  'me.1h': '想把喜欢的事当成工作',
  'me.1p': '我在香港的专上学院读的是酒店管理。那时我开始想：“难道我要一辈子做不喜欢的工作、学不喜欢的知识吗？”人生大部分时间都在工作，那不如把喜欢的事当成工作。于是毕业后我花了一年学日语，又用了大约一年半存学费，选择来到日本的 HAL 大阪学习游戏制作。',
  'me.2h': '让我认识游戏魅力的《魔兽世界》',
  'me.2p': '我最喜欢的游戏是《魔兽世界》。它有精心打造的世界观，玩家之间也有足够多的互动玩法。这是第一款让我感到“我正生活在这个世界里”的游戏。能体验到和现实不同的感受，能做到现实中做不到的事——我认为这就是游戏的魅力。',
  'me.3h': '想做的东西，和能玩的东西',
  'me.3p': '在 BatBeatBoost 里，我想了很多有趣的机制，比如时间倒流和加速，但找不到实现的方法，只好放弃。在 FORGE 里，我已经把真实锻造的大量工序大幅精简。即便如此，对第一次玩的人来说还是太多太难，于是我增加了教学、删减了内容。每做一部作品，我都在学习“想做的东西”和“别人能玩的东西”之间的差距。',
  'me.4h': '喜欢意外，却又有点不安',
  'me.4p': '游戏以外，我喜欢逛街购物。在店里遇到意想不到的商品，会让我非常兴奋。可是事情不按计划进行时我会有点不安，什么都不发生又会觉得无聊。就是这样矛盾的性格，“意外”和“意料之中”正中间的那个距离，是我最喜欢的。',
  'skill.lang': '编程语言',
  'skill.tool': '工具',
  'skill.toollist': '<li>DirectX 11</li><li>SourceTree</li><li>Claude / ChatGPT（调查、讨论、辅助实现）</li>',
  'cert.h': '资格证书',
  'cert.list': '<li>2024 日本语能力测试 N2</li><li>2025 CG 工程师检定 Basic</li><li>2026 信息活用试验 2 级</li>',
  'award.h': '获奖经历',
  'award.list': '<li>2025 DX 原创游戏校内比赛 构成力奖（状态机追逐）</li><li>2025 HAL 大阪 一年精勤奖</li>',
  'vision.1h': '做出回馈到玩家手上的“手感”',
  'vision.1p': '敲击、斩切、闪避那一瞬间的爽快感<br>用画面、声音、振动，以及自己写的物理回馈给玩家',
  'vision.2h': '先让人玩，再重新做',
  'vision.2p': '做好的东西先请别人玩<br>观察对方在哪里卡住，一次又一次地重做',
  'photo.1': '每次回乡，都会和高中朋友去香港爬山',
  'photo.2': '和同学在 HAL 大阪的教室',
  'photo.3': '工作中',
  'photo.4': '高中毕业时，在狮子山上',
  'photo.5': '香港的山路',

  // ---- home: works ----
  'works.hint': '点击标题或缩略图可查看详情。',
  'forge.title': 'FORGE<span class="works-badge">代表作</span>',
  'forge.sum': '个人制作，C++ / DirectX 11，不使用引擎。加热、锻打、锻造一把剑的第一人称打铁游戏',
  'forge.dl': `
              <dt>个人制作</dt>
              <dd>制作时间：约 4 个月</dd>
              <dd>制作动机：想从机制开始，亲手做出“每一锤都会改变铁的形状”的手感！</dd>
              <dt>概要</dt>
              <dd><ul>
                <li>通过 加热 → 锻打 → 研磨 → 再加热 → 淬火 → 回火 → 试斩 共 7 道工序，打造一把剑</li>
                <li>每道工序的好坏，都会反映在最后试斩的锋利程度上</li>
                <li>一局约 3～5 分钟</li>
              </ul></dd>
              <dt>实现技术</dt>
              <dd><ul>
                <li>锤子的弹簧-阻尼物理</li>
                <li>从敲击位置推进形状的锻造模型</li>
                <li>工序状态机 + 配方（数据驱动）</li>
                <li>试斩的网格切割 + 刚体</li>
                <li>PBR / IBL / 体积光等渲染</li>
              </ul></dd>
              <dt>一句话</dt>
              <dd>我用 AI（Claude）做调查和实现的草稿。设计、取舍和调整都由我自己决定，AI 写的代码我会理解到能用自己的话解释，才放进作品。</dd>
              <dt>使用的库</dt>
              <dd><ul><li>Assimp</li><li>XAudio2</li><li>SDL3</li><li>Dear ImGui</li><li>DirectXTex</li></ul></dd>`,
  'forge.more': '查看详细作品说明 →',

  'er.sum': '个人制作，Unity（C#）。滑铲、射击、一路冲到底的第一人称射击游戏。共 3 关',
  'er.dl': `
              <dt>个人制作</dt>
              <dd>制作时间：3 天</dd>
              <dd>制作缘由：想把第一个冲进敌阵的爽快感，浓缩进一个短小的游戏！</dd>
              <dt>概要</dt>
              <dd><ul><li>只有滑铲的时候，才能又快又能开枪</li><li>滑铲每 1.5 秒一次。打倒敌人就能马上再滑</li><li>每关 30 秒～2 分钟，按时间评 S～C</li></ul></dd>
              <dt>实现技术</dt>
              <dd><ul><li>游戏规则与 Unity 分离，用单元测试检查</li><li>敌人的行为是一个状态一个类的状态机，种类的差别只在数据（ScriptableObject）</li><li>玩家和界面做成一个 Prefab，全部关卡共用</li><li>59 个自动测试 + 会自己跑关卡的机器人</li></ul></dd>
              <dt>一句话</dt>
              <dd>有一处布置，机器人过得去，我自己玩却躲不开。于是按人的操作误差调整了间隔，并把“不减速也能通过”定为所有关卡的规则。实现使用了 AI（Claude），玩法方向和难度由我自己试玩后决定。</dd>
              <dt>素材</dt>
              <dd>BGM：Hyper Ultra-Racing / cynicmusic（CC0）<br>枪声：Vincent Sevedge（<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>，有加工）</dd>`,
  'er.pv': '观看宣传片（42 秒，有声音）→',
  'er.src': '源代码（GitHub）→',

  'bbb.sum': '团队制作，DirectX 2D。随着节奏闪避并反弹 Boss 攻击的节奏动作游戏',
  'bbb.dl': `
              <dt>团队制作</dt>
              <dd>制作时间：3 个月</dd>
              <dd>负责：Boss 的设计、行为与攻击逻辑，关卡</dd>
              <dd>插画：团队的设计师</dd>
              <dt>概要</dt>
              <dd><ul><li>用状态机管理 Boss 的行为</li><li>制作攻击逻辑和关卡，负责游戏玩法的核心部分</li></ul></dd>
              <dt>一句话</dt>
              <dd>早期版本的节奏和闪避手感都不好，让我吃了很多苦头。因为这次经验，下一部作品 FORGE 我把“手感”定为最重要的目标。</dd>`,

  'chase.title': '状态机追逐',
  'chase.sum': '个人制作，C++ / DirectX 3D，校内比赛“构成力奖”。躲避警车监视、前往终点的潜行游戏',
  'chase.dl': `
              <dt>个人制作</dt>
              <dd>制作时间：1 个月</dd>
              <dd>获奖：校内比赛“构成力奖”</dd>
              <dt>概要</dt>
              <dd><ul><li>把警车 AI 分成 5 个状态（巡逻、警戒、追踪、搜索、攻击），用状态机管理</li><li>警戒值随与玩家的距离增减，到 100 就转为追踪</li><li>把类和文件夹的结构整理成易读、易改的形式</li></ul></dd>
              <dt>一句话</dt>
              <dd>状态直接写在代码里、不能用数据增加，是这部作品的问题。在 FORGE 中，我用配方（数据）来排列工序，回答了这个问题。</dd>`,

  'mag.title': 'Magnetopia',
  'mag.sum': '团队制作（8 人），Unity（C#），UI 程序（辅助）。切换磁极前进的磁铁动作游戏',
  'mag.dl': `
              <dt>团队制作（8 人）</dt>
              <dd>制作时间：2 个月</dd>
              <dd>负责：UI 程序（辅助）</dd>
              <dt>概要</dt>
              <dd><ul><li>实现连接 UI 显示与游戏进程的部分</li><li>作为主程序的助手，阅读其他人的代码并添加功能</li></ul></dd>
              <dt>一句话</dt>
              <dd>在阅读别人代码的过程中，我深刻体会到设计和整理的重要性。</dd>`,

  'cyber.sum': '个人制作，DirectX 2D。在 2048 益智玩法上加入赛博朋克风格演出的作品',
  'cyber.dl': `
              <dt>个人制作</dt>
              <dd>制作时间：1 个半月</dd>
              <dt>概要</dt>
              <dd><ul><li>用经过时间（elapsedTime）控制动画</li><li>用动画、音效和着色器，让每次操作都有反馈</li></ul></dd>
              <dt>一句话</dt>
              <dd>因为优先追求完成度，代码结构留下了问题。这成为我从下一部作品开始重新审视设计的契机。</dd>`,

  'horror.title': '恐怖之屋',
  'horror.sum': '个人制作，Unity（C#），5 天。一边躲避敌人一边寻找出口的恐怖游戏',
  'horror.dl': `
              <dt>个人制作</dt>
              <dd>制作时间：5 天</dd>
              <dt>概要</dt>
              <dd><ul><li>把敌人的行为按状态分开控制</li><li>做出探索黑暗地图、收集道具、逃脱的完整流程</li></ul></dd>
              <dt>一句话</dt>
              <dd>第一部理解并使用了状态机的作品，成为之后所有作品设计的原点。</dd>`,

  // ---- home: career ----
  'career.list': `
      <li><span>2018 09</span> 石篱天主教中学　毕业</li>
      <li><span>2021 09</span> 香港专业教育学院（IVE）　酒店管理　毕业</li>
      <li><span>2024 10</span> HAL 大阪　日间部 2 年制课程　游戏学科　入学</li>
      <li><span>2026 10</span> HAL 大阪　游戏学科　游戏程序专业　毕业</li>`,

  // ---- FORGE page ----
  'fg.page.title': 'FORGE | 曾 俊ホウ Portfolio',
  'fg.tags': '<li class="hot">代表作</li><li>个人制作</li><li>C++</li><li>DirectX 11</li><li>HLSL</li>',
  'fg.concept': '用“敲击的手感”锻造一把剑。',
  'fg.spec1': `
      <dt>类型</dt><dd>第一人称 打铁模拟</dd>
      <dt>制作人数</dt><dd>1 人（个人制作）</dd>
      <dt>制作时间</dt><dd>约 4 个月</dd>
      <dt>游玩时间</dt><dd>一局约 3～5 分钟</dd>`,
  'fg.spec2': `
      <dt>开发环境</dt><dd>C++ / DirectX 11 / HLSL（不使用引擎）</dd>
      <dt>使用的库</dt><dd>Assimp / XAudio2 / SDL3 / Dear ImGui</dd>
      <dt>负责</dt><dd>全部程序、游戏设计</dd>
      <dt>源代码</dt><dd><a href="https://github.com/stanley199909" target="_blank" rel="noopener">GitHub</a></dd>`,
  'fg.ov.h': '游戏概要',
  'fg.ov.1': '玩家成为矮人铁匠，从头到尾打造一把剑。在炉中加热铁块，在铁砧上锻打成形，用砂轮研磨，放进水里淬火，在炭火上回火，最后用自己的剑试斩稻草人。',
  'fg.ov.2': '每道工序的好坏都会直接反映在试斩结果上。越用心打造的剑，斩起来越爽快。',
  'fg.st.h': '为什么做这部作品',
  'fg.st.1b': '喜欢的东西',
  'fg.st.1p': '《天国：拯救2》的打铁。我喜欢一块铁亲手变成一把武器的过程，就像自己成了一名匠人。这和我喜欢 RPG 的理由一样：在游戏里，可以成为和平时不一样的自己。',
  'fg.st.2b': '前作的问题',
  'fg.st.2cap': 'BatBeatBoost（团队制作）',
  'fg.st.2p': '在 BatBeatBoost 中，我没能把操作手感做好。',
  'fg.st.3b': '所以做了它',
  'fg.st.3p': '我想把“手感”作为唯一的最高目标，从底层机制开始自己做。',
  'fg.th.h': '主题',
  'fg.th.1': '所有功能都用这一句话来取舍',
  'fg.th.t': '“每一锤，都会成为剑。”',
  'fg.th.2': '把敲击、研磨、斩切的手感，用画面、声音和振动回馈给玩家。',
  'fg.p1': '<h3>敲击的手感</h3><p>蓄力后挥下的锤子由弹簧物理驱动。敲击的质量会改变声音、火花和顿帧（Hit Stop）。</p>',
  'fg.p2': '<h3>铁会回应</h3><p>铁从敲击的位置延展，颜色随温度变化。冷掉的铁再怎么敲也不会延展。</p>',
  'fg.p3': '<h3>斩切的手感</h3><p>沿着刀刃经过的平面真正切开网格，被切下的部分作为刚体掉落。</p>',
  'fg.tech.h': '技术',
  'fg.tech.intro': '不使用引擎，用 C++ / DirectX 11 开发。下面按“选择理由 → 实现 → 问题 → 解决 → 结果”的顺序，说明为主题而做的机制。',
  'fg.t1.head': '<h3>① 锤子的弹簧-阻尼物理</h3><span class="kw">胡克定律 ／ 半隐式欧拉法（辛欧拉法）</span>',
  'fg.t1.why': '<b>选择理由</b><p>固定动作的动画，做不出“蓄力越久落得越快，打到铁上会弹回来”的手感。为了让每一锤的结果都不同，我决定用物理来驱动。</p>',
  'fg.t1.howb': '实现方法',
  'fg.t1.how': '挥下时以固定加速度下落，打到铁时的速度记录为“敲击力度”。之后用弹簧（拉回原本高度的力）和阻尼（与速度成正比的阻力），让锤子一边摆动一边回到原位。',
  'fg.t1.code': `<span class="c">// 回弹：弹簧-阻尼</span>
<span class="k">float</span> tension    = -stiffness * (m_lift - restLift); <span class="c">// 回复力（胡克定律）</span>
<span class="k">float</span> resistance = -damping   *  m_vel;              <span class="c">// 阻尼力（与速度成正比）</span>
<span class="k">float</span> accel      = (tension + resistance) / mass;

m_vel  += accel * dt;  <span class="c">// 先更新速度，</span>
m_lift += m_vel * dt;  <span class="c">// 再用新的速度移动位置</span>`,
  'fg.t1.prob': '<b>问题</b><p>处理瞬间变重、一帧的时间（dt）变大时，弹簧会摆动过头，动作就坏了。</p>',
  'fg.t1.fix': '<b>解决方法</b><p>给 dt 设上限，积分改用“先更新速度”的半隐式欧拉法。在相同计算量下，比普通（显式）欧拉法更稳定。</p>',
  'fg.t1.res': '<b>结果与下一步</b><p>敲击力度会随蓄力时间改变，手上能分辨出重的一锤和轻的一锤。下一步，我想让回弹随锤子打中的位置而变化。</p>',
  'fg.t2.head': '<h3>② 从敲击位置推进形状的锻造模型</h3><span class="kw">按高斯分布分配</span>',
  'fg.t2.why': '<b>选择理由</b><p>如果铁不从敲击的位置开始变化，就感受不到“是我这一锤让形状前进了”。另一方面，如果形状完全由敲法决定（自由造型），第一次玩的人很难做到完成。所以我做了一个“敲在哪里会反映在形状上，但一定能完成”的机制。</p>',
  'fg.t2.how': '把剑身沿长度方向分成 20 格，每格记录“剩余工作量”。一次好的敲击，会以打中的位置为中心，按高斯分布的权重从周围的格子扣除工作量。已经完成的格子接收不了的部分，转给最近的未完成格子。画面上，则按每格的进度，把顶点从粗坯模型插值（morph）到成品模型。',
  'fg.t2.code': `<span class="c">// 1) 按高斯分布的权重，把工作量分给未完成的格子</span>
<span class="k">for</span> (<span class="k">int</span> i = 0; i &lt; N; ++i)
{
    <span class="k">if</span> (m_left[i] &lt;= 0.0f) <span class="k">continue</span>;               <span class="c">// 已完成的格子不接收</span>
    <span class="k">float</span> take = fminf(m_left[i], amount * falloff(i) / wsum);
    m_left[i] -= take;
    taken     += take;
}
<span class="c">// 2) 接收不了的部分，转给最近的未完成格子</span>
<span class="k">float</span> rest = amount - taken;`,
  'fg.t2.prob': '<b>问题</b><p>试玩时，在只剩 1% 的格子旁边敲，会被判定为“已经完成”，结果一直无法完成。剑尖末端的格子也因为锤子打不到正上方而无法完成。</p>',
  'fg.t2.fix': '<b>解决方法</b><p>把判定从“锤子正下方的格子”改成“一锤能影响的范围内（权重 0.5 以上）有没有未完成的格子”。另外，剩余不到 3% 的格子视为已完成。</p>',
  'fg.t2.res': '<b>结果与下一步</b><p>现在有效敲击 8 次，一面就一定会完成。敲击的好坏只影响分数，不改变工作量。下一步，我想挑战由敲法直接改变形状的自由造型。</p>',

  'fg.t3.head': '<h3>③ 工序状态机与配方</h3><span class="kw">分层状态机 ／ 数据驱动</span>',
  'fg.t3.why': '<b>选择理由</b><p>前作“状态机追逐”的状态直接写在代码里，每增加一个状态都要改代码。打铁的工序很多，而且像“加热”这样的工序会出现两次。所以我决定用数据来保存工序的顺序。</p>',
  'fg.t3.how': '状态机本体沿用了“状态机追逐”的代码。一道工序对应一个状态类（加热、锻打、研磨、淬火、回火、试斩）。工序的顺序和画面上的提示文字写在配方（数组数据）里。工序结束时，<code>AdvanceStep()</code> 会切换到配方里的下一道工序。场景本身的状态（标题／游玩／结果）之中再包含工序的状态，形成两层结构。',
  'fg.t3.code': `<span class="c">// 配方 = 工序的顺序（数据）。增加武器 = 增加这个</span>
<span class="k">const</span> WeaponRecipe ShortSword = { <span class="s">"Short Sword"</span>, {
    { StepName::Heat,   u8<span class="s">"加熱"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 加热</span>
    { StepName::Forge,  u8<span class="s">"鍛造"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 锻打</span>
    { StepName::Grind,  u8<span class="s">"研ぎ"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 研磨</span>
    { StepName::Heat,   u8<span class="s">"再加熱"</span>, u8<span class="s">"..."</span> },   <span class="c">// 再加热：重复使用同一个状态</span>
    ...
}};

<span class="k">void</span> SceneForge::AdvanceStep()   <span class="c">// 工序结束时调用（节选）</span>
{
    ++m_stepIdx;
    <span class="k">if</span> (m_stepIdx &gt;= (<span class="k">int</span>)m_recipe-&gt;steps.size()) { FinishGame(); <span class="k">return</span>; }
    m_stepMachine.ChangeState(StepKey(m_recipe-&gt;steps[m_stepIdx].type));
}`,
  'fg.t3.prob': '<b>问题</b><p>校内评审时，有人希望能按工序分别练习。如果每次练习都写一段“从中间工序开始”的处理，每道工序都会多出专用的代码。</p>',
  'fg.t3.fix': '<b>解决方法</b><p>把练习课程也做成“从第几道工序到第几道”的数据，放进配方里。代码没有改。</p>',
  'fg.t3.res': '<b>结果与下一步</b><p>7 道工序（加热出现 2 次）和 5 个练习课程，都只靠数据就做出来了。下一步，我想加入第二把武器的配方，验证是否真的不改代码就能增加武器。</p>',

  'fg.t4.head': '<h3>④ 试斩的网格切割与刚体</h3><span class="kw">网格切割 ／ 耳切法 ／ 序列冲量法</span>',
  'fg.t4.why': '<b>选择理由</b><p>如果换成预先做好的“切开后的模型”，无论砍在哪里，切法都一样。为了让刀刃经过的地方真的被切开，我选择实际切割网格。</p>',
  'fg.t4.how': '用有符号距离判断每个顶点在刀刃平面的正面还是背面。跨越平面的三角形在交点处分割。切口的轮廓用“耳切法”分成三角形，封上盖子，让每块都保持封闭的形状。被切下的一侧作为自己写的刚体掉落。',
  'fg.t4.code': `<span class="k">for</span> (<span class="k">int</span> it = 0; it &lt; p.contactIters; ++it)   <span class="c">// 把所有接触点反复跑好几轮</span>
    <span class="k">for</span> (Contact&amp; c : contacts)
    {
        <span class="k">float</span> dj   = (c.targetVn - vn) / EffectiveMassInv(c.r, c.n);
        <span class="k">float</span> newN = fmaxf(c.accN + dj, 0.0f);  <span class="c">// 限制的是累计值，而不是每一次</span>
        dj     = newN - c.accN;                 <span class="c">// （不会产生把物体拉进地面的力）</span>
        c.accN = newN;
        ApplyImpulseAt(XMVectorScale(c.n, dj), c.r);
    }`,
  'fg.t4.prob': '<b>问题</b><p>掉到地上的碎块一直抖动，停不下来。第一版的顺序是“先移动，再把陷进地面的部分推出来”，所以每一帧都会陷进地面又被推出来。</p>',
  'fg.t4.fix': '<b>解决方法</b><p>把顺序改成“先用接触修正速度，再移动”。改用“序列冲量法”，把所有接触点反复跑好几轮，一点一点修正冲量。另外允许 5mm 以内的穿透，只把超出的部分分几帧推回去。</p>',
  'fg.t4.res': '<b>结果与下一步</b><p>碎块现在会安静地停在地上。下一步，就像反省里写的，我想改善斩中那一瞬间的手感（画面与重量感）。</p>',

  'fg.t5.head': '<h3>⑤ 线性空间 + HDR + ACES 色调映射</h3><span class="kw">伽马校正 ／ 色调映射</span>',
  'fg.t5.p': '一开始，我直接用带伽马的颜色计算光照，并把亮度截断在 0～1。光的叠加因此不正确，整个画面发白、发灰。后来改成把贴图转回线性空间计算，超过 1 的亮度保留在 16 位浮点的画面（HDR）里，最后用 ACES 色调映射压进屏幕能显示的范围。炉火和烧红的铁现在能很亮，同时不失去颜色。',
  'fg.t5.before': '修改前：画面发白、发灰',
  'fg.t5.after': '修改后：明暗和颜色清楚',
  'fg.ai.cap': '删除之前，我确认了所有用到废品率（m_spoil）的 10 个地方',
  'fg.pt.h': '试玩与改进',
  'fg.pt.intro': '在校内评审和同学试玩中，观察玩家在哪里卡住，然后重新制作。',
  'fg.pt.list': `
          <li class="card"><span class="d">10/23</span><p>第一次玩的人用了 6 分 30 秒。发现研磨和走路的时间太长。</p></li>
          <li class="card"><span class="d">改进</span><p>研磨到 85% 自动完成，并缩短工序之间的切换。目标是 5 分钟以内。</p></li>
          <li class="card"><span class="d">11/14</span><p>把分散在画面 4 个地方的 UI 集中到中央 1 处。难度改为 3 个等级。</p></li>`,
  'fg.ai.h': 'AI 的使用方式',
  'fg.ai.p': '我用 AI（Claude）做实现的草稿和技术调查。但是做什么、采用哪种机制、数值怎么定，都由我自己决定。AI 写的代码我会请它解释原理，理解到能在面试中用自己的话说明之后才使用。也有没有采纳 AI 方案的时候。例如 AI 做了一个“废品率”，失误累积到一定程度就会失败；但求职作品是要请企业的人试玩的，一次失误就要从头再来只会浪费时间，所以我判断把它删掉。',
  'fg.nx.h': '反省与下一步',
  'fg.nx.1b': '最遗憾的：试斩的手感',
  'fg.nx.1p': '我原本想让试斩成为最后的奖励，但到现在还是不满意。挥刀很拖沓，斩中那一瞬间的画面也很弱，做不出《只狼：影逝二度》那种“真的打中了”的手感。这是我自己最遗憾的部分。',
  'fg.nx.2b': '反省：作品核心的选择',
  'fg.nx.2p': '因为喜欢打铁，我以锻造本身为中心来做这部作品。可是，自己喜欢的东西和玩家觉得好玩的东西并不一样。以锻造为中心，让游戏能扩展的方向只局限在锻造之内。',
  'fg.nx.3b': '如果再做一次',
  'fg.nx.3cap': 'Medieval Crafter: Blacksmith © Compact Core Games',
  'fg.nx.3p': '我想像《Medieval Crafter: Blacksmith》（日文名《大锻冶师》）那样，把锻造作为经营的一部分。保留 FORGE 做出的锻造手感，用经营玩法扩展内容，目标是做出同时满足“我想做的东西”和“玩家觉得好玩的东西”的作品。'
};
