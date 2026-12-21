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
  'me.2h': 'World of Warcraft, the game that showed me what games can be',
  'me.2p': 'My favourite game is World of Warcraft. It has a richly built world and plenty of ways for players to play together. It was the first game that made me feel "I am living in this world." Feeling something different from real life, and doing what is impossible in reality — I believe that is the magic of games.',
  'me.3h': 'What I want to make, and what people can play',
  'me.3p': 'In BatBeatBoost, I came up with many interesting mechanics, such as rewinding and speeding up time, but could not find a way to implement them and gave them up. In FORGE, I greatly reduced the many steps of real blacksmithing. Even so, first-time players found it long and difficult, so I added tutorials and cut content. With every game I make, I learn more about the gap between what I want to make and what people can actually play.',
  'me.4h': 'I love surprises, but they make me a little nervous',
  'me.4p': 'Outside games, I love shopping. Finding an item I never expected in a store excites me. Yet when things do not go as planned I get a little anxious, and when nothing happens I get bored. With this contradictory personality, my favourite place is right between "unexpected" and "as expected."',
  'skill.lang': 'Languages',
  'skill.tool': 'Tools',
  'skill.toollist': '<li>DirectX 11</li><li>SourceTree</li><li>Claude / ChatGPT (research, discussion, implementation support)</li>',
  'cert.h': 'Certifications',
  'cert.list': '<li>2024 Japanese-Language Proficiency Test (JLPT) N2</li><li>2025 CG Engineer Certification, Basic</li><li>2026 J-Kentei Information Utilization Test, Grade 2</li>',
  'award.h': 'Awards',
  'award.list': '<li>2025 In-school DirectX Original Game Competition — Structure Award (State Machine Chase)</li><li>2025 HAL Osaka One-Year Diligence Award</li>',
  'vision.1h': 'Creating the "feel" that comes back to the player\'s hands',
  'vision.1p': 'The moment of satisfaction from striking, cutting, dodging —<br>returned through visuals, sound, vibration, and physics I built myself',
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
              <dd>I used AI (Claude) for research and implementation drafts. I made the design, adoption and tuning decisions myself, and only adopted AI code after understanding it well enough to explain it in my own words.</dd>
              <dt>Libraries</dt>
              <dd><ul><li>Assimp</li><li>XAudio2</li><li>SDL3</li><li>Dear ImGui</li><li>DirectXTex</li></ul></dd>`,
  'forge.more': 'See the full project description →',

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
  'fg.t2': `
          <div class="tech-head"><h3>② A forging model where the shape progresses from where you strike</h3><span class="kw">Distribution by Gaussian</span></div>
          <p>(Full write-up in the same format coming soon) The amount you strike is spread to the surrounding cells, and any excess goes to nearby unfinished cells, so every strike always becomes shape.</p>`,
  'fg.t3': `
          <div class="tech-head"><h3>③ Step state machine and recipes</h3><span class="kw">Hierarchical state machine / data-driven</span></div>
          <p>(Full write-up in the same format coming soon) Each step is one state, and the order of steps and their targets are held in a recipe (data). This answers the problem in my earlier game Chase, where states were hard-coded.</p>`,
  'fg.t4': `
          <div class="tech-head"><h3>④ Mesh slicing and rigid bodies for the test cut</h3><span class="kw">Mesh slicing / ear clipping / sequential impulses</span></div>
          <p>(Full write-up in the same format coming soon) The mesh is split in two along the blade\'s plane, the cross-section is capped, and the cut-off side falls as a rigid body.</p>`,
  'fg.pt.h': 'Playtesting and improvement',
  'fg.pt.intro': 'At school reviews and classmates\' playtests, I watched where players got stuck and rebuilt the game.',
  'fg.pt.list': `
          <li class="card"><span class="d">10/23</span><p>A first-time player took 6 min 30 s. Grinding and walking turned out to be too long.</p></li>
          <li class="card"><span class="d">Fix</span><p>Grinding now finishes automatically at 85%, and step transitions are shorter. Target: under 5 minutes.</p></li>
          <li class="card"><span class="d">11/14</span><p>Merged the UI scattered across 4 places on screen into one place in the centre. Added 3 difficulty levels.</p></li>`,
  'fg.ai.h': 'How I used AI',
  'fg.ai.p': 'I used AI (Claude) for implementation drafts and technical research. However, I decided myself what to make, which systems to adopt and how to set the numbers. I had the AI explain how its code worked, and only used it after understanding it well enough to explain it in my own words in an interview. There were also times I did not adopt the AI\'s ideas. For example, the AI built a "scrap rate" where mistakes add up until you fail. But a job-hunting piece is something company staff will try out, and having to start over after one mistake would waste their time, so I decided to remove it.',
  'fg.nx.h': 'Reflection and next steps',
  'fg.nx.1b': 'Biggest regret: the feel of the test cut',
  'fg.nx.1p': 'I wanted the test cut to be the final reward, and I am still not satisfied with it. The swing feels sluggish and the moment of cutting looks weak, so it never gives the "I really hit it" feel of "SEKIRO." This is the part I regret most.',
  'fg.nx.2b': 'Reflection: choosing the core of the game',
  'fg.nx.2p': 'I love blacksmithing, so I built the game around forging itself. But what I love and what players enjoy were not the same. Because forging was the centre, the ways to expand the game were limited to forging alone.',
  'fg.nx.3b': 'If I made it again',
  'fg.nx.3cap': 'Medieval Crafter: Blacksmith © Compact Core Games',
  'fg.nx.3p': 'Like "Medieval Crafter: Blacksmith," I would build forging in as one part of running a business. Keeping the forging feel I made in FORGE, I would expand the content with management gameplay, aiming for a game that satisfies both "what I want to make" and "what players enjoy."'
};
