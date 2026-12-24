// Traditional Chinese. Keys match data-i18n in the HTML; missing keys fall back to Japanese.
window.I18N_DICT = window.I18N_DICT || {};
window.I18N_DICT['zh-Hant'] = {
  // ---- shared ----
  'drive': '作品 Google Drive ↗',
  'foot.site': '作品集網站',
  'foot.copy': '© 2026 曾 俊ホウ. All rights reserved. ／ 其他公司作品的圖片版權歸各權利人所有',

  // ---- home: about ----
  'name.reading': 'TSANG CHUN FUNG',
  'affiliation': 'HAL 大阪 遊戲學科 遊戲程式專業 畢業<br>志願成為遊戲程式設計師',
  'me.h': '關於我',
  'me.1h': '想把喜歡的事當成工作',
  'me.1p': '我在香港的專上學院讀的是酒店管理。那時我開始想：「難道我要一輩子做不喜歡的工作、學不喜歡的知識嗎？」人生大部分時間都在工作，那不如把喜歡的事當成工作。於是畢業後我花了一年學日語，又用了大約一年半儲學費，選擇來到日本的 HAL 大阪學習遊戲製作。',
  'me.2h': '讓我認識遊戲魅力的《魔獸世界》',
  'me.2p': '我最喜歡的遊戲是《魔獸世界》。它有精心打造的世界觀，玩家之間也有足夠多的互動玩法。這是第一款讓我感到「我正生活在這個世界裏」的遊戲。能體驗到和現實不同的感受，能做到現實中做不到的事——我認為這就是遊戲的魅力。',
  'me.3h': '想做的東西，和能玩的東西',
  'me.3p': '在 BatBeatBoost 裏，我想了很多有趣的機制，例如時間倒流和加速，但找不到實現的方法，只好放棄。在 FORGE 裏，我已經把真實鍛造的大量工序大幅精簡。即使如此，對第一次玩的人來說還是太多太難，於是我增加了教學、刪減了內容。每做一部作品，我都在學習「想做的東西」和「別人能玩的東西」之間的差距。',
  'me.4h': '喜歡意外，卻又有點不安',
  'me.4p': '遊戲以外，我喜歡逛街購物。在店裏遇到意想不到的商品，會讓我非常興奮。可是事情不按計劃進行時我會有點不安，甚麼都不發生又會覺得無聊。就是這樣矛盾的性格，「意外」和「意料之中」正中間的那個距離，是我最喜歡的。',
  'skill.lang': '程式語言',
  'skill.tool': '工具',
  'skill.toollist': '<li>DirectX 11</li><li>SourceTree</li><li>Claude / ChatGPT（調查、討論、輔助實作）</li>',
  'cert.h': '資格證書',
  'cert.list': '<li>2024 日本語能力試驗 N2</li><li>2025 CG 工程師檢定 Basic</li><li>2026 資訊活用試驗 2 級</li>',
  'award.h': '得獎經歷',
  'award.list': '<li>2025 DX 原創遊戲校內比賽 構成力獎（狀態機追逐）</li><li>2025 HAL 大阪 一年精勤獎</li>',
  'vision.1h': '做出回饋到玩家手上的「手感」',
  'vision.1p': '敲擊、斬切、閃避那一瞬間的爽快感<br>用畫面、聲音、震動，以及自己寫的物理回饋給玩家',
  'vision.2h': '先讓人玩，再重新做',
  'vision.2p': '做好的東西先請別人玩<br>觀察對方在哪裏卡住，一次又一次地重做',
  'photo.1': '每次回鄉，都會和中學朋友去香港行山',
  'photo.2': '和同學在 HAL 大阪的教室',
  'photo.3': '工作中',
  'photo.4': '中學畢業時，在獅子山上',
  'photo.5': '香港的山路',

  // ---- home: works ----
  'works.hint': '點擊標題或縮圖可查看詳情。',
  'forge.title': 'FORGE<span class="works-badge">代表作</span>',
  'forge.sum': '個人製作，C++ / DirectX 11，不使用引擎。加熱、鍛打、鍛造一把劍的第一人稱打鐵遊戲',
  'forge.dl': `
              <dt>個人製作</dt>
              <dd>製作時間：約 4 個月</dd>
              <dd>製作動機：想從機制開始，親手做出「每一錘都會改變鐵的形狀」的手感！</dd>
              <dt>概要</dt>
              <dd><ul>
                <li>透過 加熱 → 鍛打 → 研磨 → 再加熱 → 淬火 → 回火 → 試斬 共 7 道工序，打造一把劍</li>
                <li>每道工序的好壞，都會反映在最後試斬的鋒利程度上</li>
                <li>一局約 3～5 分鐘</li>
              </ul></dd>
              <dt>實作技術</dt>
              <dd><ul>
                <li>錘子的彈簧-阻尼物理</li>
                <li>從敲擊位置推進形狀的鍛造模型</li>
                <li>工序狀態機 + 配方（資料驅動）</li>
                <li>試斬的網格切割 + 剛體</li>
                <li>PBR / IBL / 體積光等渲染</li>
              </ul></dd>
              <dt>一句話</dt>
              <dd>我用 AI（Claude）做調查和實作的草稿。設計、取捨和調整都由我自己決定，AI 寫的程式碼我會理解到能用自己的話解釋，才放進作品。</dd>
              <dt>使用的函式庫</dt>
              <dd><ul><li>Assimp</li><li>XAudio2</li><li>SDL3</li><li>Dear ImGui</li><li>DirectXTex</li></ul></dd>`,
  'forge.more': '查看詳細作品說明 →',

  'er.sum': '個人製作，Unity（C#）。滑鏟、射擊、一路衝到底的第一人稱射擊遊戲。共 3 關',
  'er.dl': `
              <dt>個人製作</dt>
              <dd>製作時間：3 天</dd>
              <dd>製作緣由：想把第一個衝進敵陣的爽快感，濃縮進一個短小的遊戲！</dd>
              <dt>概要</dt>
              <dd><ul><li>只有滑鏟的時候，才能又快又能開槍</li><li>滑鏟每 1.5 秒一次。打倒敵人就能馬上再滑</li><li>每關 30 秒～2 分鐘，按時間評 S～C</li></ul></dd>
              <dt>實作技術</dt>
              <dd><ul><li>遊戲規則與 Unity 分離，用單元測試檢查</li><li>敵人的行為是一個狀態一個類別的狀態機，種類的差別只在資料（ScriptableObject）</li><li>玩家和介面做成一個 Prefab，全部關卡共用</li><li>59 個自動測試 + 會自己跑關卡的機器人</li></ul></dd>
              <dt>一句話</dt>
              <dd>有一處佈置，機器人過得去，我自己玩卻躲不開。於是按人的操作誤差調整了間隔，並把「不減速也能通過」定為所有關卡的規則。實作使用了 AI（Claude），玩法方向和難度由我自己試玩後決定。</dd>
              <dt>素材</dt>
              <dd>BGM：Hyper Ultra-Racing / cynicmusic（CC0）<br>槍聲：Vincent Sevedge（<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>，有加工）</dd>`,
  'er.pv': '觀看宣傳片（42 秒，有聲音）→',
  'er.src': '原始碼（GitHub）→',

  'bbb.sum': '團隊製作，DirectX 2D。隨著節奏閃避並反彈 Boss 攻擊的節奏動作遊戲',
  'bbb.dl': `
              <dt>團隊製作</dt>
              <dd>製作時間：3 個月</dd>
              <dd>負責：Boss 的設計、行為與攻擊邏輯，關卡</dd>
              <dd>插畫：團隊的設計師</dd>
              <dt>概要</dt>
              <dd><ul><li>用狀態機管理 Boss 的行為</li><li>製作攻擊邏輯和關卡，負責遊戲玩法的核心部分</li></ul></dd>
              <dt>一句話</dt>
              <dd>早期版本的節奏和閃避手感都不好，讓我吃了很多苦頭。因為這次經驗，下一部作品 FORGE 我把「手感」定為最重要的目標。</dd>`,

  'chase.title': '狀態機追逐',
  'chase.sum': '個人製作，C++ / DirectX 3D，校內比賽「構成力獎」。躲避警車監視、前往終點的潛行遊戲',
  'chase.dl': `
              <dt>個人製作</dt>
              <dd>製作時間：1 個月</dd>
              <dd>得獎：校內比賽「構成力獎」</dd>
              <dt>概要</dt>
              <dd><ul><li>把警車 AI 分成 5 個狀態（巡邏、警戒、追蹤、搜索、攻擊），用狀態機管理</li><li>警戒值隨與玩家的距離增減，到 100 就轉為追蹤</li><li>把類別和資料夾的結構整理成易讀、易改的形式</li></ul></dd>
              <dt>一句話</dt>
              <dd>狀態直接寫在程式碼裏、不能用資料增加，是這部作品的問題。在 FORGE 中，我用配方（資料）來排列工序，回答了這個問題。</dd>`,

  'mag.title': 'Magnetopia',
  'mag.sum': '團隊製作（8 人），Unity（C#），UI 程式（輔助）。切換磁極前進的磁鐵動作遊戲',
  'mag.dl': `
              <dt>團隊製作（8 人）</dt>
              <dd>製作時間：2 個月</dd>
              <dd>負責：UI 程式（輔助）</dd>
              <dt>概要</dt>
              <dd><ul><li>實作連接 UI 顯示與遊戲進程的部分</li><li>作為主程式的助手，閱讀其他人的程式碼並加入功能</li></ul></dd>
              <dt>一句話</dt>
              <dd>在閱讀別人程式碼的過程中，我深刻體會到設計和整理的重要性。</dd>`,

  'cyber.sum': '個人製作，DirectX 2D。在 2048 益智玩法上加入賽博朋克風格演出的作品',
  'cyber.dl': `
              <dt>個人製作</dt>
              <dd>製作時間：1 個半月</dd>
              <dt>概要</dt>
              <dd><ul><li>用經過時間（elapsedTime）控制動畫</li><li>用動畫、音效和著色器，讓每次操作都有回饋</li></ul></dd>
              <dt>一句話</dt>
              <dd>因為優先追求完成度，程式碼結構留下了問題。這成為我從下一部作品開始重新審視設計的契機。</dd>`,

  'horror.title': '恐怖之屋',
  'horror.sum': '個人製作，Unity（C#），5 天。一邊躲避敵人一邊尋找出口的恐怖遊戲',
  'horror.dl': `
              <dt>個人製作</dt>
              <dd>製作時間：5 天</dd>
              <dt>概要</dt>
              <dd><ul><li>把敵人的行為按狀態分開控制</li><li>做出探索黑暗地圖、收集道具、逃脫的完整流程</li></ul></dd>
              <dt>一句話</dt>
              <dd>第一部理解並使用了狀態機的作品，成為之後所有作品設計的原點。</dd>`,

  // ---- home: career ----
  'career.list': `
      <li><span>2018 09</span> 石籬天主教中學　畢業</li>
      <li><span>2021 09</span> 香港專業教育學院（IVE）　酒店管理　畢業</li>
      <li><span>2024 10</span> HAL 大阪　日間部 2 年制課程　遊戲學科　入學</li>
      <li><span>2026 10</span> HAL 大阪　遊戲學科　遊戲程式專業　畢業</li>`,

  // ---- FORGE page ----
  'fg.page.title': 'FORGE | 曾 俊ホウ Portfolio',
  'fg.tags': '<li class="hot">代表作</li><li>個人製作</li><li>C++</li><li>DirectX 11</li><li>HLSL</li>',
  'fg.concept': '用「敲擊的手感」鍛造一把劍。',
  'fg.spec1': `
      <dt>類型</dt><dd>第一人稱 打鐵模擬</dd>
      <dt>製作人數</dt><dd>1 人（個人製作）</dd>
      <dt>製作時間</dt><dd>約 4 個月</dd>
      <dt>遊玩時間</dt><dd>一局約 3～5 分鐘</dd>`,
  'fg.spec2': `
      <dt>開發環境</dt><dd>C++ / DirectX 11 / HLSL（不使用引擎）</dd>
      <dt>使用的函式庫</dt><dd>Assimp / XAudio2 / SDL3 / Dear ImGui</dd>
      <dt>負責</dt><dd>全部程式、遊戲設計</dd>
      <dt>原始碼</dt><dd><a href="https://github.com/stanley199909" target="_blank" rel="noopener">GitHub</a></dd>`,
  'fg.ov.h': '遊戲概要',
  'fg.ov.1': '玩家成為矮人鐵匠，從頭到尾打造一把劍。在爐中加熱鐵塊，在鐵砧上鍛打成形，用砂輪研磨，放進水裏淬火，在炭火上回火，最後用自己的劍試斬稻草人。',
  'fg.ov.2': '每道工序的好壞都會直接反映在試斬結果上。越用心打造的劍，斬起來越爽快。',
  'fg.st.h': '為甚麼做這部作品',
  'fg.st.1b': '喜歡的東西',
  'fg.st.1p': '《天國：拯救2》的打鐵。我喜歡一塊鐵親手變成一把武器的過程，就像自己成了一名匠人。這和我喜歡 RPG 的理由一樣：在遊戲裏，可以成為和平時不一樣的自己。',
  'fg.st.2b': '前作的問題',
  'fg.st.2cap': 'BatBeatBoost（團隊製作）',
  'fg.st.2p': '在 BatBeatBoost 中，我沒能把操作手感做好。',
  'fg.st.3b': '所以做了它',
  'fg.st.3p': '我想把「手感」作為唯一的最高目標，從底層機制開始自己做。',
  'fg.th.h': '主題',
  'fg.th.1': '所有功能都用這一句話來取捨',
  'fg.th.t': '「每一錘，都會成為劍。」',
  'fg.th.2': '把敲擊、研磨、斬切的手感，用畫面、聲音和震動回饋給玩家。',
  'fg.p1': '<h3>敲擊的手感</h3><p>蓄力後揮下的錘子由彈簧物理驅動。敲擊的質量會改變聲音、火花和頓幀（Hit Stop）。</p>',
  'fg.p2': '<h3>鐵會回應</h3><p>鐵從敲擊的位置延展，顏色隨溫度變化。冷掉的鐵再怎麼敲也不會延展。</p>',
  'fg.p3': '<h3>斬切的手感</h3><p>沿著刀刃經過的平面真正切開網格，被切下的部分作為剛體掉落。</p>',
  'fg.tech.h': '技術',
  'fg.tech.intro': '不使用引擎，用 C++ / DirectX 11 開發。以下按「選擇理由 → 實作 → 問題 → 解決 → 結果」的順序，說明為主題而做的機制。',
  'fg.t1.head': '<h3>① 錘子的彈簧-阻尼物理</h3><span class="kw">胡克定律 ／ 半隱式歐拉法（辛歐拉法）</span>',
  'fg.t1.why': '<b>選擇理由</b><p>固定動作的動畫，做不出「蓄力越久落得越快，打到鐵上會彈回來」的手感。為了讓每一錘的結果都不同，我決定用物理來驅動。</p>',
  'fg.t1.howb': '實作方法',
  'fg.t1.how': '揮下時以固定加速度下落，打到鐵時的速度記錄為「敲擊力度」。之後用彈簧（拉回原本高度的力）和阻尼（與速度成正比的阻力），讓錘子一邊擺動一邊回到原位。',
  'fg.t1.code': `<span class="c">// 回彈：彈簧-阻尼</span>
<span class="k">float</span> tension    = -stiffness * (m_lift - restLift); <span class="c">// 回復力（胡克定律）</span>
<span class="k">float</span> resistance = -damping   *  m_vel;              <span class="c">// 阻尼力（與速度成正比）</span>
<span class="k">float</span> accel      = (tension + resistance) / mass;

m_vel  += accel * dt;  <span class="c">// 先更新速度，</span>
m_lift += m_vel * dt;  <span class="c">// 再用新的速度移動位置</span>`,
  'fg.t1.prob': '<b>問題</b><p>處理瞬間變重、一幀的時間（dt）變大時，彈簧會擺動過頭，動作就壞了。</p>',
  'fg.t1.fix': '<b>解決方法</b><p>給 dt 設上限，積分改用「先更新速度」的半隱式歐拉法。在相同計算量下，比普通（顯式）歐拉法更穩定。</p>',
  'fg.t1.res': '<b>結果與下一步</b><p>敲擊力度會隨蓄力時間改變，手上能分辨出重的一錘和輕的一錘。下一步，我想讓回彈隨錘子打中的位置而變化。</p>',
  'fg.t2.head': '<h3>② 從敲擊位置推進形狀的鍛造模型</h3><span class="kw">按高斯分佈分配</span>',
  'fg.t2.why': '<b>選擇理由</b><p>如果鐵不從敲擊的位置開始變化，就感受不到「是我這一錘讓形狀前進了」。另一方面，如果形狀完全由敲法決定（自由造型），第一次玩的人很難做到完成。所以我做了一個「敲在哪裏會反映在形狀上，但一定能完成」的機制。</p>',
  'fg.t2.how': '把劍身沿長度方向分成 20 格，每格記錄「剩餘工作量」。一次好的敲擊，會以打中的位置為中心，按高斯分佈的權重從周圍的格子扣除工作量。已經完成的格子接收不了的部分，轉給最近的未完成格子。畫面上，則按每格的進度，把頂點從粗坯模型插值（morph）到成品模型。',
  'fg.t2.code': `<span class="c">// 1) 按高斯分佈的權重，把工作量分給未完成的格子</span>
<span class="k">for</span> (<span class="k">int</span> i = 0; i &lt; N; ++i)
{
    <span class="k">if</span> (m_left[i] &lt;= 0.0f) <span class="k">continue</span>;               <span class="c">// 已完成的格子不接收</span>
    <span class="k">float</span> take = fminf(m_left[i], amount * falloff(i) / wsum);
    m_left[i] -= take;
    taken     += take;
}
<span class="c">// 2) 接收不了的部分，轉給最近的未完成格子</span>
<span class="k">float</span> rest = amount - taken;`,
  'fg.t2.prob': '<b>問題</b><p>試玩時，在只剩 1% 的格子旁邊敲，會被判定為「已經完成」，結果一直無法完成。劍尖末端的格子也因為錘子打不到正上方而無法完成。</p>',
  'fg.t2.fix': '<b>解決方法</b><p>把判定從「錘子正下方的格子」改成「一錘能影響的範圍內（權重 0.5 以上）有沒有未完成的格子」。另外，剩餘不到 3% 的格子視為已完成。</p>',
  'fg.t2.res': '<b>結果與下一步</b><p>現在有效敲擊 8 次，一面就一定會完成。敲擊的好壞只影響分數，不改變工作量。下一步，我想挑戰由敲法直接改變形狀的自由造型。</p>',

  'fg.t3.head': '<h3>③ 工序狀態機與配方</h3><span class="kw">階層式狀態機 ／ 資料驅動</span>',
  'fg.t3.why': '<b>選擇理由</b><p>前作「狀態機追逐」的狀態直接寫在程式碼裏，每增加一個狀態都要改程式碼。打鐵的工序很多，而且像「加熱」這樣的工序會出現兩次。所以我決定用資料來保存工序的順序。</p>',
  'fg.t3.how': '狀態機本體沿用了「狀態機追逐」的程式碼。一道工序對應一個狀態類別（加熱、鍛打、研磨、淬火、回火、試斬）。工序的順序和畫面上的提示文字寫在配方（陣列資料）裏。工序結束時，<code>AdvanceStep()</code> 會切換到配方裏的下一道工序。場景本身的狀態（標題／遊玩／結果）之中再包含工序的狀態，形成兩層結構。',
  'fg.t3.code': `<span class="c">// 配方 = 工序的順序（資料）。增加武器 = 增加這個</span>
<span class="k">const</span> WeaponRecipe ShortSword = { <span class="s">"Short Sword"</span>, {
    { StepName::Heat,   u8<span class="s">"加熱"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 加熱</span>
    { StepName::Forge,  u8<span class="s">"鍛造"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 鍛打</span>
    { StepName::Grind,  u8<span class="s">"研ぎ"</span>,   u8<span class="s">"..."</span> },   <span class="c">// 研磨</span>
    { StepName::Heat,   u8<span class="s">"再加熱"</span>, u8<span class="s">"..."</span> },   <span class="c">// 再加熱：重複使用同一個狀態</span>
    ...
}};

<span class="k">void</span> SceneForge::AdvanceStep()   <span class="c">// 工序結束時呼叫（節錄）</span>
{
    ++m_stepIdx;
    <span class="k">if</span> (m_stepIdx &gt;= (<span class="k">int</span>)m_recipe-&gt;steps.size()) { FinishGame(); <span class="k">return</span>; }
    m_stepMachine.ChangeState(StepKey(m_recipe-&gt;steps[m_stepIdx].type));
}`,
  'fg.t3.prob': '<b>問題</b><p>校內評審時，有人希望能按工序分別練習。如果每次練習都寫一段「從中間工序開始」的處理，每道工序都會多出專用的程式碼。</p>',
  'fg.t3.fix': '<b>解決方法</b><p>把練習課程也做成「從第幾道工序到第幾道」的資料，放進配方裏。程式碼沒有改。</p>',
  'fg.t3.res': '<b>結果與下一步</b><p>7 道工序（加熱出現 2 次）和 5 個練習課程，都只靠資料就做出來了。下一步，我想加入第二把武器的配方，驗證是否真的不改程式碼就能增加武器。</p>',

  'fg.t4.head': '<h3>④ 試斬的網格切割與剛體</h3><span class="kw">網格切割 ／ 耳切法 ／ 序列衝量法</span>',
  'fg.t4.why': '<b>選擇理由</b><p>如果換成預先做好的「切開後的模型」，無論砍在哪裏，切法都一樣。為了讓刀刃經過的地方真的被切開，我選擇實際切割網格。</p>',
  'fg.t4.how': '用有號距離判斷每個頂點在刀刃平面的正面還是背面。跨越平面的三角形在交點處分割。切口的輪廓用「耳切法」分成三角形，封上蓋子，讓每塊都保持封閉的形狀。被切下的一側作為自己寫的剛體掉落。',
  'fg.t4.code': `<span class="k">for</span> (<span class="k">int</span> it = 0; it &lt; p.contactIters; ++it)   <span class="c">// 把所有接觸點反覆跑好幾輪</span>
    <span class="k">for</span> (Contact&amp; c : contacts)
    {
        <span class="k">float</span> dj   = (c.targetVn - vn) / EffectiveMassInv(c.r, c.n);
        <span class="k">float</span> newN = fmaxf(c.accN + dj, 0.0f);  <span class="c">// 限制的是累計值，而不是每一次</span>
        dj     = newN - c.accN;                 <span class="c">// （不會產生把物體拉進地面的力）</span>
        c.accN = newN;
        ApplyImpulseAt(XMVectorScale(c.n, dj), c.r);
    }`,
  'fg.t4.prob': '<b>問題</b><p>掉到地上的碎塊一直抖動，停不下來。第一版的順序是「先移動，再把陷進地面的部分推出來」，所以每一幀都會陷進地面又被推出來。</p>',
  'fg.t4.fix': '<b>解決方法</b><p>把順序改成「先用接觸修正速度，再移動」。改用「序列衝量法」，把所有接觸點反覆跑好幾輪，一點一點修正衝量。另外允許 5mm 以內的穿透，只把超出的部分分幾幀推回去。</p>',
  'fg.t4.res': '<b>結果與下一步</b><p>碎塊現在會安靜地停在地上。下一步，就像反省裏寫的，我想改善斬中那一瞬間的手感（畫面與重量感）。</p>',

  'fg.t5.head': '<h3>⑤ 線性空間 + HDR + ACES 色調映射</h3><span class="kw">伽馬校正 ／ 色調映射</span>',
  'fg.t5.p': '一開始，我直接用帶伽馬的顏色計算光照，並把亮度截斷在 0～1。光的疊加因此不正確，整個畫面發白、發灰。後來改成把貼圖轉回線性空間計算，超過 1 的亮度保留在 16 位元浮點的畫面（HDR）裏，最後用 ACES 色調映射壓進螢幕能顯示的範圍。爐火和燒紅的鐵現在能很亮，同時不失去顏色。',
  'fg.t5.before': '修改前：畫面發白、發灰',
  'fg.t5.after': '修改後：明暗和顏色清楚',
  'fg.ai.cap': '刪除之前，我確認了所有用到廢品率（m_spoil）的 10 個地方',
  'fg.pt.h': '試玩與改進',
  'fg.pt.intro': '在校內評審和同學試玩中，觀察玩家在哪裏卡住，然後重新製作。',
  'fg.pt.list': `
          <li class="card"><span class="d">10/23</span><p>第一次玩的人用了 6 分 30 秒。發現研磨和走路的時間太長。</p></li>
          <li class="card"><span class="d">改進</span><p>研磨到 85% 自動完成，並縮短工序之間的切換。目標是 5 分鐘以內。</p></li>
          <li class="card"><span class="d">11/14</span><p>把分散在畫面 4 個地方的 UI 集中到中央 1 處。難度改為 3 個等級。</p></li>`,
  'fg.ai.h': 'AI 的使用方式',
  'fg.ai.p': '我用 AI（Claude）做實作的草稿和技術調查。但是做甚麼、採用哪種機制、數值怎麼定，都由我自己決定。AI 寫的程式碼我會請它解釋原理，理解到能在面試中用自己的話說明之後才使用。也有沒有採納 AI 方案的時候。例如 AI 做了一個「廢品率」，失誤累積到一定程度就會失敗；但求職作品是要請企業的人試玩的，一次失誤就要從頭再來只會浪費時間，所以我判斷把它刪掉。',
  'fg.nx.h': '反省與下一步',
  'fg.nx.1b': '最遺憾的：試斬的手感',
  'fg.nx.1p': '我原本想讓試斬成為最後的獎勵，但到現在還是不滿意。揮刀很拖沓，斬中那一瞬間的畫面也很弱，做不出《隻狼：暗影雙死》那種「真的打中了」的手感。這是我自己最遺憾的部分。',
  'fg.nx.2b': '反省：作品核心的選擇',
  'fg.nx.2p': '因為喜歡打鐵，我以鍛造本身為中心來做這部作品。可是，自己喜歡的東西和玩家覺得好玩的東西並不一樣。以鍛造為中心，讓遊戲能擴展的方向只局限在鍛造之內。',
  'fg.nx.3b': '如果再做一次',
  'fg.nx.3cap': 'Medieval Crafter: Blacksmith © Compact Core Games',
  'fg.nx.3p': '我想像《Medieval Crafter: Blacksmith》（日文名《大鍛冶師》）那樣，把鍛造作為經營的一部分。保留 FORGE 做出的鍛造手感，用經營玩法擴展內容，目標是做出同時滿足「我想做的東西」和「玩家覺得好玩的東西」的作品。'
};
