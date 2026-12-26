// English. Keys match data-i18n in the HTML; missing keys fall back to Japanese.
window.I18N_DICT = window.I18N_DICT || {};
window.I18N_DICT['en'] = {
  // ---- shared ----
  'page.title': 'Tsang Chun Fung | Portfolio',
  'name': 'Tsang Chun Fung',
  'drive': 'Works on Google Drive ↗',
  'foot.site': 'Portfolio site',
  'foot.copy': '© 2026 Tsang Chun Fung. All rights reserved. / Images of other companies\' titles belong to their respective owners.',

  // ---- home: about ----
  'name.reading': '曾 俊ホウ',
  'affiliation': 'HAL Osaka, Game Department, Game Programming Major — Graduate<br>Aspiring game programmer',
  'me.h': 'About Me',
  'me.1h': 'I want to work at what I love',
  'me.1p': 'At a vocational college in Hong Kong, I studied hotel management. Around that time I began to wonder: "Will I spend my whole life doing work I don\'t like, learning things I don\'t care about?" Most of our life is spent working, so I wanted my work to be something I love. After graduating, I studied Japanese for a year, saved for my tuition for about a year and a half, and chose to study game development at HAL Osaka in Japan.',
  'me.creed': 'A world where you can live<br>another life.',
  'me.2h': 'World of Warcraft, the game that gave me a second life',
  'me.2p': 'My favourite game is World of Warcraft. What mattered most to me was being able to choose a faction and a race. I chose an orc of the Horde. I was drawn to its values, which respect strength and ability, and to its raw, primitive buildings, which you hardly ever see today. I felt, "this is where I belong."',
  'me.2p2': 'In World of Warcraft, fighting is not the only way to play. Some days I play PvP, some days I collect gear for its looks, and some days I level my professions. Other days I earn gold, build my house, or trade opinions with friends I get along with. Because I decide what to do, I can simply be myself in that world. Over time, it became a second life of my own. That is what draws me to games.',
  'me.2p3': 'In FORGE, the main character is not a hero who fights with a sword but a blacksmith who makes one. One reason is that I wanted to create the feeling of working and living in that world.',
  'me.2cap': 'My character (an orc). ',
  'me.3h': 'What I want to make, and what people can play',
  'me.3p': 'In BatBeatBoost, I came up with many interesting mechanics, such as rewinding and speeding up time, but could not find a way to implement them and gave them up. In FORGE, I greatly reduced the many steps of real blacksmithing. Even so, first-time players found it long and difficult, so I added tutorials and cut content. With every game I make, I learn more about the gap between what I want to make and what people can actually play.',
  'me.4h': 'I love surprises, but they make me a little nervous',
  'me.4p': 'Outside games, I love shopping. Finding an item I never expected in a store excites me. Yet when things do not go as planned I get a little anxious, and when nothing happens I get bored. With this contradictory personality, my favourite place is right between "unexpected" and "as expected."',
  'skill.lang': 'Languages',
  'skill.tool': 'Tools',
  'skill.toollist': '<li>DirectX 11</li><li>SourceTree</li><li>Claude (implementation, research, discussion)</li>',
  'cert.h': 'Certifications',
  'cert.list': '<li>2024 Japanese-Language Proficiency Test (JLPT) N2</li><li>2025 CG Engineer Certification, Basic</li><li>2026 J-Kentei Information Utilization Test, Grade 2</li>',
  'award.h': 'Awards',
  'award.list': '<li>2025 In-school DirectX Original Game Competition — Structure Award (State Machine Chase)</li><li>2025 HAL Osaka One-Year Diligence Award</li>',
  'vision.1h': 'Creating the "feel" that comes back to the player\'s hands',
  'vision.1p': 'The moment of satisfaction from striking, cutting, dodging —<br>returned through visuals, sound, vibration, and physics made without an off-the-shelf physics engine',
  'vision.2h': 'Let people play, then rebuild',
  'vision.2p': 'I have people play what I make first,<br>watch where their hands stop, and rebuild it again and again',
  'photo.1': 'Every time I go home, I go hiking in Hong Kong with my high-school friends',
  'photo.2': 'With classmates in a HAL Osaka classroom',
  'photo.3': 'Hard at work',
  'photo.4': 'On Lion Rock, around my high-school graduation',
  'photo.5': 'A mountain trail in Hong Kong',

  // ---- home: works ----
  'works.hint': 'Click a title or thumbnail to show the details.',
  'forge.title': 'FORGE<span class="works-badge">Main work</span>',
  'forge.sum': 'Solo project, C++ / DirectX 11, no engine. A first-person blacksmithing game where you heat and hammer iron into a sword',
  'forge.dl': `
              <dt>Solo project</dt>
              <dd>Development time: about 4 months</dd>
              <dd>Motivation: I wanted to build, from the mechanics up, the "feel" of every hammer blow shaping the iron!</dd>
              <dt>Overview</dt>
              <dd><ul>
                <li>Make one sword through 7 steps: heating → forging → grinding → reheating → quenching → tempering → test cutting</li>
                <li>The quality of each step shows up in the sharpness of the final test cut</li>
                <li>One run takes about 3–5 minutes</li>
              </ul></dd>
              <dt>Technology</dt>
              <dd><ul>
                <li>Spring-damper hammer physics</li>
                <li>A forging model where the shape progresses from where you strike</li>
                <li>Step state machine + recipes (data-driven)</li>
                <li>Mesh slicing + rigid bodies for the test cut</li>
                <li>Rendering: PBR / IBL / volumetric light, etc.</li>
              </ul></dd>
              <dt>Comment</dt>
              <dd>AI (Claude) writes most of the implementation code. I make the design, adoption and tuning decisions myself, and check how each system works so that I can explain it in my own words.</dd>
              <dt>Libraries</dt>
              <dd><ul><li>Assimp</li><li>XAudio2</li><li>SDL3</li><li>Dear ImGui</li><li>DirectXTex</li></ul></dd>`,
  'forge.more': 'See the full project description →',

  'er.sum': 'Solo project, Unity (C#). A first-person shooter where you slide, shoot and never stop. 3 stages',
  'er.dl': `
              <dt>Solo project</dt>
              <dd>Development time: 3 days</dd>
              <dd>Why I made it: to pack the thrill of being the first one through the door into a short game</dd>
              <dt>Overview</dt>
              <dd><ul><li>Only while sliding can you be fast and shoot at the same time</li><li>One slide every 1.5 seconds. Defeat an enemy and you can slide again at once</li><li>30 seconds to 2 minutes per stage, ranked S to C by time</li></ul></dd>
              <dt>Techniques</dt>
              <dd><ul><li>Game rules kept separate from Unity and checked with unit tests</li><li>Enemy behaviour is a state machine with one class per state; enemy types differ only in data (ScriptableObject)</li><li>Player and screens are one prefab shared by every stage</li><li>62 automated tests + a bot that runs the stages by itself</li></ul></dd>
              <dt>Comment</dt>
              <dd>One layout could be cleared by the bot but not by me. I widened the gaps to allow for human timing, and made "you can always get through without slowing down" a rule for every stage. I used AI (Claude) for the implementation, and decided the direction and difficulty by playing it myself.</dd>
              <dt>Assets</dt>
              <dd>BGM: Hyper Ultra-Racing / cynicmusic (CC0)<br>Gunshot: Vincent Sevedge (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, edited)</dd>`,
  'er.pv': 'Watch the trailer (42 s, with sound) →',
  'er.src': 'Source code (GitHub) →',

  'bbb.sum': 'Team project, DirectX 2D. A rhythm action game where you dodge and deflect a boss\'s attacks to the beat',
  'bbb.dl': `
              <dt>Team project</dt>
              <dd>Development time: 3 months</dd>
              <dd>My role: boss design, behaviour and attack logic, stages</dd>
              <dd>Illustrations: the team\'s designer</dd>
              <dt>Overview</dt>
              <dd><ul><li>Managed the boss\'s behaviour with a state machine</li><li>Built the attack logic and stages — the core of the gameplay</li></ul></dd>
              <dt>Comment</dt>
              <dd>The early version had poor rhythm and dodge feel, and I struggled with it. Because of this, I made "feel" the top goal of my next game, FORGE.</dd>`,

  'chase.title': 'State Machine Chase',
  'chase.sum': 'Solo project, C++ / DirectX 3D, "Structure Award" in an in-school competition. A stealth game where you reach the goal while avoiding police cars',
  'chase.dl': `
              <dt>Solo project</dt>
              <dd>Development time: 1 month</dd>
              <dd>Award: "Structure Award" in an in-school competition</dd>
              <dt>Overview</dt>
              <dd><ul><li>Police car AI split into 5 states (patrol, alert, chase, search, attack) and managed with a state machine</li><li>The alert value rises and falls with the distance to the player; at 100 the car starts chasing</li><li>Organised the classes and folders so the code is easy to read and change</li></ul></dd>
              <dt>Comment</dt>
              <dd>The states were written directly in code and could not be added through data. In FORGE I answered this by ordering the steps with recipes (data).</dd>`,

  'mag.title': 'Magnetopia',
  'mag.sum': 'Team project (8 people), Unity (C#), UI programmer (assistant). A magnet action game where you switch polarity to move forward',
  'mag.dl': `
              <dt>Team project (8 people)</dt>
              <dd>Development time: 2 months</dd>
              <dd>My role: UI programmer (assistant)</dd>
              <dt>Overview</dt>
              <dd><ul><li>Implemented the parts that connect UI display with game progress</li><li>As assistant to the main programmer, read other members\' code and added features</li></ul></dd>
              <dt>Comment</dt>
              <dd>Reading other people\'s code made me strongly aware of how important design and organisation are.</dd>`,

  'cyber.sum': 'Solo project, DirectX 2D. The 2048 puzzle with cyberpunk-style presentation',
  'cyber.dl': `
              <dt>Solo project</dt>
              <dd>Development time: 1.5 months</dd>
              <dt>Overview</dt>
              <dd><ul><li>Animations controlled by elapsed time (elapsedTime)</li><li>Every action gets a response through animation, sound effects and shaders</li></ul></dd>
              <dt>Comment</dt>
              <dd>Because I prioritised finishing it, problems remained in the code structure. It became the trigger for rethinking my design from the next game on.</dd>`,

  'horror.title': 'House of Fear',
  'horror.sum': 'Solo project, Unity (C#), 5 days. A horror game where you escape while running from an enemy',
  'horror.dl': `
              <dt>Solo project</dt>
              <dd>Development time: 5 days</dd>
              <dt>Overview</dt>
              <dd><ul><li>Enemy behaviour split into states and controlled separately</li><li>Built the flow of exploring a dark map, collecting items and escaping</li></ul></dd>
              <dt>Comment</dt>
              <dd>The first game where I understood and used a state machine. It became the starting point for the design of all my later games.</dd>`,

  // ---- home: career ----
  'career.list': `
      <li><span>2018 09</span> Graduated, Shek Lei Catholic Secondary School</li>
      <li><span>2021 09</span> Graduated, Hong Kong Institute of Vocational Education (IVE), Hotel Management</li>
      <li><span>2024 10</span> Entered HAL Osaka, Game Department (2-year daytime course)</li>
      <li><span>2026 10</span> Graduated, HAL Osaka, Game Department, Game Programming Major</li>`,

  // ---- FORGE page ----
  'fg.page.title': 'FORGE | Tsang Chun Fung Portfolio',
  'fg.tags': '<li class="hot">Main work</li><li>Solo project</li><li>C++</li><li>DirectX 11</li><li>HLSL</li>',
  'fg.concept': 'Forge a sword through the feel of every strike.',
  'fg.spec1': `
      <dt>Genre</dt><dd>First-person blacksmithing simulation</dd>
      <dt>Team size</dt><dd>1 (solo project)</dd>
      <dt>Development</dt><dd>About 4 months</dd>
      <dt>Play time</dt><dd>About 3–5 minutes per run</dd>`,
  'fg.spec2': `
      <dt>Environment</dt><dd>C++ / DirectX 11 / HLSL (no engine)</dd>
      <dt>Libraries</dt><dd>Assimp / XAudio2 / SDL3 / Dear ImGui</dd>
      <dt>Role</dt><dd>All programming, game design</dd>
      <dt>Source</dt><dd><a href="https://github.com/stanley199909" target="_blank" rel="noopener">GitHub</a></dd>`,
  'fg.ov.h': 'Overview',
  'fg.ov.1': 'You become a dwarf blacksmith and make one sword from start to finish. Heat the iron in the forge, hammer it into shape on the anvil, grind it on the whetstone, quench it in water, temper it over the coals, and finally test your own sword on a straw dummy.',
  'fg.ov.2': 'The quality of every step carries straight into the test cut. The more carefully you make the sword, the better it cuts.',
  'fg.st.h': 'Why I made it',
  'fg.st.1b': 'What I love',
  'fg.st.1p': 'The blacksmithing in "Kingdom Come: Deliverance II." I loved the process of turning a lump of iron into a weapon with my own hands. It felt like becoming a craftsman — the same reason I love RPGs: in a game I can become someone different from my everyday self.',
  'fg.st.2b': 'The problem in my previous game',
  'fg.st.2cap': 'BatBeatBoost (team project)',
  'fg.st.2p': 'In BatBeatBoost, I could not make the controls feel good.',
  'fg.st.3b': 'So I made this',
  'fg.st.3p': 'I wanted to make "feel" the single top goal and build the mechanics myself from the ground up.',
  'fg.th.h': 'Theme',
  'fg.th.1': 'Every feature was chosen by this one line',
  'fg.th.t': '"Every strike becomes the sword."',
  'fg.th.2': 'The feel of striking, grinding and cutting is returned through visuals, sound and vibration.',
  'fg.p1': '<h3>The feel of striking</h3><p>The hammer you charge and swing down is driven by spring physics. The sound, sparks and hit stop change with the quality of the strike.</p>',
  'fg.p2': '<h3>The iron responds</h3><p>The iron stretches from where you strike, and its colour changes with temperature. Cold iron does not stretch, however hard you hit it.</p>',
  'fg.p3': '<h3>The feel of cutting</h3><p>The mesh is actually cut along the plane the blade passed through, and the cut-off part falls as a rigid body.</p>',
  'fg.tech.h': 'Technology',
  'fg.tech.intro': 'Built in C++ / DirectX 11 without a game engine. Below, each system made for the theme is explained in the order "why I chose it → implementation → problem → solution → result."',
  'fg.t1.after': 'With the fix (the actual game): it returns to its rest height at once',
  'fg.t1.before': 'Without the fix (for comparison): the hammer swings wildly after a frame drop',
  'fg.t1.note': 'Right after the second strike I force a frame drop (5 frames of 0.12 s each). On the left, the dt limit is removed and the plain Euler method is used.',
  'fg.t2.after': 'After: one strike beside it finishes the blade',
  'fg.t2.before': 'Before (recreated): the cell with 1% left never finishes, however often you strike',
  'fg.t2.note': 'Same scene, same input. The circle, the labels and the cells at the bottom were added for this explanation and do not appear in the game.',
  'fg.t3.cap': 'The start of each of the 7 steps (excerpt). Both heating steps run on the same state class, and the guide text comes from the recipe.',
  'fg.t4.after': 'After: it comes to rest soon after landing',
  'fg.t4.before': 'Before (recreated): on the ground the speed never reaches 0, so the piece keeps trembling',
  'fg.t4.note': 'The same cut. The pieces fall differently because the physics differ. The graph was added for this explanation.',
  'fg.t1.head': '<h3>① Spring-damper hammer physics</h3><span class="kw">Hooke\'s law / symplectic Euler method</span>',
  'fg.t1.why': '<b>Why I chose it</b><p>A fixed animation cannot give the feel of "the harder you charge, the faster it falls and bounces off the iron." I drove it with physics so that every strike has a different result.</p>',
  'fg.t1.howb': 'Implementation',
  'fg.t1.how': 'The swing falls with a constant acceleration, and the speed when it hits the iron is recorded as the strike strength. After that, a spring (a force pulling it back to its rest height) and a damper (resistance proportional to speed) bring it back to its position while swinging.',
  'fg.t1.code': `<span class="c">// Return: spring-damper</span>
<span class="k">float</span> tension    = -stiffness * (m_lift - restLift); <span class="c">// restoring force (Hooke's law)</span>
<span class="k">float</span> resistance = -damping   *  m_vel;              <span class="c">// damping force (proportional to speed)</span>
<span class="k">float</span> accel      = (tension + resistance) / mass;

m_vel  += accel * dt;  <span class="c">// update the velocity first,</span>
m_lift += m_vel * dt;  <span class="c">// then move with the new velocity</span>`,
  'fg.t1.prob': '<b>Problem</b><p>When processing briefly slows down and one frame\'s time (dt) gets large, the spring swings too far and the motion breaks.</p>',
  'fg.t1.fix': '<b>Solution</b><p>I capped dt and used the symplectic Euler method, which updates the velocity first. For the same cost, it is more stable than the plain (explicit) Euler method.</p>',
  'fg.t1.res': '<b>Result / next step</b><p>The strike strength now changes with how long you charge, so you can feel the difference between a heavy blow and a light one. Next, I want the bounce to change with where the hammer hits.</p>',
  'fg.t2.head': '<h3>② A forging model where the shape progresses from where you strike</h3><span class="kw">Gaussian-weighted distribution</span>',
  'fg.t2.why': '<b>Why I chose it</b><p>If the iron does not change where you strike, you cannot feel that "my blow moved the shape forward." On the other hand, with free-form shaping where the result depends entirely on how you strike, a first-time player can never reach a finished sword. So I built a system where "where you strike shows in the shape, but the sword is always completed."</p>',
  'fg.t2.how': 'The blade is divided into 20 cells along its length, and each cell holds its "remaining work." A good strike removes work from the surrounding cells with Gaussian weights centred on the impact point. Any amount a finished cell cannot take goes to the nearest unfinished cell. Visually, the vertices are interpolated (morphed) from the rough model toward the finished model according to each cell\'s progress.',
  'fg.t2.code': `<span class="c">// 1) Share the work among unfinished cells by Gaussian weight</span>
<span class="k">for</span> (<span class="k">int</span> i = 0; i &lt; N; ++i)
{
    <span class="k">if</span> (m_left[i] &lt;= 0.0f) <span class="k">continue</span>;               <span class="c">// finished cells take nothing</span>
    <span class="k">float</span> take = fminf(m_left[i], amount * falloff(i) / wsum);
    m_left[i] -= take;
    taken     += take;
}
<span class="c">// 2) What could not be taken goes to the nearest unfinished cell</span>
<span class="k">float</span> rest = amount - taken;`,
  'fg.t2.prob': '<b>Problem</b><p>In a playtest, striking next to a cell with 1% left was judged "already finished," so the face could never be completed. Cells at the very tip could not be finished either, because the hammer cannot land directly above them.</p>',
  'fg.t2.fix': '<b>Solution</b><p>I changed the check from "the cell directly under the hammer" to "is there an unfinished cell within the strike\'s reach (weight 0.5 or more)." Cells with less than 3% left are now treated as finished.</p>',
  'fg.t2.res': '<b>Result / next step</b><p>One face is now always finished after exactly 8 valid strikes. The quality of a strike affects only the score, never the amount of work. Next, I want to try free-form shaping, where how you strike changes the shape itself.</p>',

  'fg.t3.head': '<h3>③ Step state machine and recipes</h3><span class="kw">Hierarchical state machine / data-driven</span>',
  'fg.t3.why': '<b>Why I chose it</b><p>In my earlier game Chase, the states were written directly in code, so adding a state meant changing the code. Blacksmithing has many steps, and some appear twice (like heating). So I decided to hold the order of steps as data.</p>',
  'fg.t3.how': 'I reused the state machine from Chase. Each step is one state class (heat, forge, grind, quench, temper, test cut). The order of steps and the on-screen guide text are written in a recipe (an array of data). When a step ends, <code>AdvanceStep()</code> switches to the next step in the recipe. The steps live inside the scene\'s own states (title / play / result), giving a two-layer structure.',
  'fg.t3.code': `<span class="c">// Recipe = the order of steps (data). More weapons = more of these</span>
<span class="k">const</span> WeaponRecipe ShortSword = { <span class="s">"Short Sword"</span>, {
    { StepName::Heat,   u8<span class="s">"加熱"</span>,   u8<span class="s">"..."</span> },   <span class="c">// heat</span>
    { StepName::Forge,  u8<span class="s">"鍛造"</span>,   u8<span class="s">"..."</span> },   <span class="c">// forge</span>
    { StepName::Grind,  u8<span class="s">"研ぎ"</span>,   u8<span class="s">"..."</span> },   <span class="c">// grind</span>
    { StepName::Heat,   u8<span class="s">"再加熱"</span>, u8<span class="s">"..."</span> },   <span class="c">// reheat: the same state reused</span>
    ...
}};

<span class="k">void</span> SceneForge::AdvanceStep()   <span class="c">// called when a step ends (excerpt)</span>
{
    ++m_stepIdx;
    <span class="k">if</span> (m_stepIdx &gt;= (<span class="k">int</span>)m_recipe-&gt;steps.size()) { FinishGame(); <span class="k">return</span>; }
    m_stepMachine.ChangeState(StepKey(m_recipe-&gt;steps[m_stepIdx].type));
}`,
  'fg.t3.prob': '<b>Problem</b><p>At a school review, players said they wanted to practise each step on its own. Writing special code to start from a middle step would add custom code for every step.</p>',
  'fg.t3.fix': '<b>Solution</b><p>I made the practice courses data too ("from step N to step M") and put them in the recipe. No code was changed.</p>',
  'fg.t3.res': '<b>Result / next step</b><p>The 7 steps (heating appears twice) and 5 practice courses were built from data alone. Next, I want to add a second weapon recipe to confirm that weapons really can be added without changing code.</p>',

  'fg.t4.head': '<h3>④ Mesh slicing and rigid bodies for the test cut</h3><span class="kw">Mesh slicing / ear clipping / sequential impulses</span>',
  'fg.t4.why': '<b>Why I chose it</b><p>Swapping in a pre-made "already cut" model gives the same cut wherever you strike. To make it cut exactly where the blade passed, I slice the mesh for real.</p>',
  'fg.t4.how': 'For each vertex, a signed distance tells which side of the blade\'s plane it is on. Triangles that cross the plane are split at the crossing points. The outline of the cut is triangulated with ear clipping and capped, so each piece stays a closed solid. The cut-off side falls as a self-built rigid body.',
  'fg.t4.code': `<span class="k">for</span> (<span class="k">int</span> it = 0; it &lt; p.contactIters; ++it)   <span class="c">// loop over every contact several times</span>
    <span class="k">for</span> (Contact&amp; c : contacts)
    {
        <span class="k">float</span> dj   = (c.targetVn - vn) / EffectiveMassInv(c.r, c.n);
        <span class="k">float</span> newN = fmaxf(c.accN + dj, 0.0f);  <span class="c">// clamp the running total, not each step,</span>
        dj     = newN - c.accN;                 <span class="c">// so it never pulls the body into the ground</span>
        c.accN = newN;
        ApplyImpulseAt(XMVectorScale(c.n, dj), c.r);
    }`,
  'fg.t4.prob': '<b>Problem</b><p>Pieces that fell on the ground kept trembling and never settled. The first version moved the body first and then pushed it out of the ground, so every frame it sank in and was pushed out again.</p>',
  'fg.t4.fix': '<b>Solution</b><p>I changed the order to "fix the velocity with the contacts, then move." I used sequential impulses, which loop over all contact points several times and correct the impulses little by little. I also allow up to 5 mm of overlap and only push back the overlap beyond that, over several frames.</p>',
  'fg.t4.res': '<b>Result / next step</b><p>The pieces now come to rest quietly on the ground. Next, I want players to feel the difference between a good sword and a bad one more clearly when they cut.</p>',

  'fg.t5.head': '<h3>⑤ Linear space + HDR + ACES tone mapping</h3><span class="kw">Gamma correction / tone mapping</span>',
  'fg.t5.p': 'At first, lighting was calculated on gamma-encoded colours, and brightness was clipped to 0–1. Light did not add up correctly, so the whole image looked washed out and milky. I changed it to convert textures to linear space for the calculations, keep brightness above 1 in a 16-bit floating-point (HDR) image, and finally fit it to the screen with ACES tone mapping. The forge fire and hot iron can now be bright without losing their colour.',
  'fg.t5.before': 'Before: washed out and milky',
  'fg.t5.after': 'After: clear contrast and colour',
  'fg.ai.cap': 'Before deleting it, I checked all 10 places that used the scrap rate (m_spoil)',
  'fg.pt.h': 'Playtesting and improvement',
  'fg.pt.intro': 'At school reviews and classmates\' playtests, I watched where players got stuck and rebuilt the game.',
  'fg.pt.list': `
          <li class="card"><span class="d">10/23</span><p>A first-time player took 6 min 30 s. Grinding and walking turned out to be too long.</p></li>
          <li class="card"><span class="d">Fix</span><p>Grinding now finishes automatically at 85%, and step transitions are shorter. Target: under 5 minutes.</p></li>
          <li class="card"><span class="d">11/14</span><p>Merged the UI scattered across 4 places on screen into one place in the centre. Added 3 difficulty levels.</p></li>`,
  'fg.ai.h': 'How I used AI',
  'fg.ai.list': `
            <div><b>AI I use</b><p>Claude (Pro plan). I also used ChatGPT (Plus plan) before, but the results often differed from what I asked for, so I cancelled it and now use only Claude.</p></div>
            <div><b>Who does what</b><p>AI writes most of the implementation code. I decide what to make, which systems to adopt and how to set the numbers that shape the feel, by playing the game myself.</p></div>
            <div><b>How I give instructions</b><ol><li>Before any code, the AI explains what it will build, why and how. It writes only after I decide</li><li>I keep the rules in a file it reads every time (no unexplained numbers in the code, no added features I did not ask for, always explain what changed and why)</li><li>The AI confirms that every change builds. I check the behaviour and feel by playing</li><li>I explain the system back in my own words, and ask again about anything I cannot explain</li></ol></div>
            <div><b>What helped most</b><p>The speed of implementation and debugging while making my games. Finding the cause of a bug in particular was much faster than searching alone.</p></div>
            <div><b>What went wrong, and my fix</b><p>Sometimes it changed things I had not asked for. Once, when I asked it to rebuild how the steps are managed, the flow changed without my asking from "finished once everything is hammered" to "not finished until a key is pressed." I then added a rule: "ask first before any change that affects gameplay," and I always play the game after a change.</p></div>
            <div><b>An idea I rejected</b><p>The AI built a "scrap rate" where mistakes add up until you fail. But a job-hunting piece is something company staff will try out, and starting over because of mistakes would waste their time, so I removed it.</p></div>
            <div><b>Outside development</b><p>I also use it to gather job-hunting information, compare products before buying, and look up everyday questions.</p></div>`,
  'fg.nx.h': 'Reflection and next steps',
  'fg.nx.1b': 'Biggest regret: the feel of the test cut',
  'fg.nx.1list': `
            <div><b>What is wrong</b><p>The swing feels sluggish and the moment of cutting looks weak. Of all the steps, this is the only one that looks unfinished.</p></div>
            <div><b>Why I fell short</b><p>What I love in "SEKIRO" is the intense exchange of deflecting an enemy's attack. That feel exists because the opponent responds. In FORGE the opponent is a straw dummy that never moves, so nothing comes back. But adding full combat would have lowered the quality of the forging, which is the heart of the game.</p></div>
            <div><b>Why I still included it</b><p>To show players how good their sword is, I went back and forth between two ideas: a test cut and a shop that sells swords. The shop would let players feel more like a craftsman. But adding it would have made the play time much longer, when I was trying to shorten it. I chose the test cut, because it shows the quality of the sword most directly, even in a short session.</p></div>
            <div><b>The issue</b><p>With the test cut, it ends once you have swung the sword yourself. I realised that what truly makes me happy is someone else using the sword I made.</p></div>
            <div><b>How I will improve</b><p>I think a shop should not be added onto a blacksmithing game afterwards; it belongs in a game whose theme is buying and selling. Next, I want to build all the way to the point where the sword passes into someone else's hands and the result comes back to the player.</p></div>`,
  'fg.nx.2b': 'Reflection: choosing the core of the game',
  'fg.nx.2p': 'I love blacksmithing, so I built the game around forging itself. But what I love and what players enjoy were not the same. Because forging was the centre, the ways to expand the game were limited to forging alone.',
  'fg.nx.3b': 'If I made it again',
  'fg.nx.3cap': 'Medieval Crafter: Blacksmith © Compact Core Games',
  'fg.nx.3p': 'In "Medieval Crafter: Blacksmith," adventurers use the weapons you make. Your work helps someone in that world. I felt this was a much better response to the player than my test cut on a straw dummy. Next, I want to make forging one part of running a business, expand the world and the gameplay, and make a game where the swords you forge pass into other hands. The forging feel I built in FORGE will be used there too.'
};
