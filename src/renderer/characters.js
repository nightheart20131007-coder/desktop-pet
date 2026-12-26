// 共享角色定义：pet.html（宠物窗口）与 characters.html（角色选择窗口）共用
// 每个角色是一段 SVG innerHTML，统一画布 viewBox="0 0 200 200"
// .eye 为瞳孔元素（支持眨眼与视线跟随）

  // ============ 角色定义（SVG 立体渲染，含渐变高光/阴影） ============
  // 每个角色返回一段 SVG innerHTML。统一画布 viewBox="0 0 200 200"。
  // 通用元素 class：.eye（可眨眼）、.pupil（瞳孔高光）

  const CAT_WARRIOR = `
    <defs>
      <radialGradient id="g1" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffd66b"/><stop offset="100%" stop-color="#f5a623"/></radialGradient>
      <radialGradient id="g2" cx="40%" cy="35%"><stop offset="0%" stop-color="#f5a623"/><stop offset="100%" stop-color="#d98a13"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="42" ry="10" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M45,52 L52,12 L78,42 Z" fill="#f5a623"/><path d="M52,18 L55,38 L66,40 Z" fill="#ff9eb0"/>
      <path d="M155,52 L148,12 L122,42 Z" fill="#f5a623"/><path d="M148,18 L145,38 L134,40 Z" fill="#ff9eb0"/>
      <ellipse cx="100" cy="92" rx="60" ry="54" fill="url(#g1)"/>
      <ellipse cx="62" cy="108" rx="17" ry="19" fill="#fff" opacity="0.9"/>
      <ellipse cx="138" cy="108" rx="17" ry="19" fill="#fff" opacity="0.9"/>
      <circle class="eye" cx="64" cy="110" r="9" fill="#3b2f2f"/>
      <circle class="eye" cx="136" cy="110" r="9" fill="#3b2f2f"/>
      <circle cx="67" cy="107" r="3" fill="#fff"/>
      <circle cx="139" cy="107" r="3" fill="#fff"/>
      <path d="M100,118 L108,118 L104,124 Z" fill="#f58a8a"/>
      <path d="M94,126 Q100,132 106,126" stroke="#7a5c3e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="52" cy="98" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="148" cy="98" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <path d="M100,130 Q108,140 104,152 L118,164 Q112,150 124,142 Q110,138 112,126 Z" fill="#f5a623"/>
      <ellipse cx="100" cy="168" rx="38" ry="30" fill="url(#g2)"/>
      <ellipse cx="100" cy="162" rx="22" ry="16" fill="#fff" opacity="0.55"/>
      <path d="M138,160 Q156,158 160,150" stroke="#d98a13" stroke-width="8" fill="none" stroke-linecap="round"/>
    </g>`;

  const THORN_DOG = `
    <defs>
      <radialGradient id="g3" cx="40%" cy="35%"><stop offset="0%" stop-color="#b0927f"/><stop offset="100%" stop-color="#8d6e63"/></radialGradient>
      <radialGradient id="g4" cx="40%" cy="35%"><stop offset="0%" stop-color="#8d6e63"/><stop offset="100%" stop-color="#6d4c41"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="44" ry="10" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M42,66 Q30,26 40,12 Q62,30 66,60 Z" fill="#6d4c41"/>
      <path d="M158,66 Q170,26 160,12 Q138,30 134,60 Z" fill="#6d4c41"/>
      <ellipse cx="100" cy="96" rx="58" ry="50" fill="url(#g3)"/>
      <ellipse cx="100" cy="116" rx="30" ry="24" fill="#fff" opacity="0.75"/>
      <circle class="eye" cx="72" cy="102" r="8" fill="#2f2a28"/>
      <circle class="eye" cx="128" cy="102" r="8" fill="#2f2a28"/>
      <circle cx="75" cy="99" r="2.8" fill="#fff"/><circle cx="131" cy="99" r="2.8" fill="#fff"/>
      <ellipse cx="100" cy="120" rx="10" ry="8" fill="#3b2f2f"/>
      <path d="M90,128 Q100,134 110,128" stroke="#5a4a42" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M112,120 Q120,124 122,130" fill="#f58a8a"/>
      <ellipse cx="46" cy="100" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="154" cy="100" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="100" cy="170" rx="42" ry="30" fill="url(#g4)"/>
      <ellipse cx="100" cy="162" rx="24" ry="16" fill="#fff" opacity="0.5"/>
    </g>`;

  const ORANGE_CAT = `
    <defs>
      <radialGradient id="g5" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffc966"/><stop offset="100%" stop-color="#f59a23"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="40" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M50,50 L58,10 L82,40 Z" fill="#f59a23"/><path d="M150,50 L142,10 L118,40 Z" fill="#f59a23"/>
      <ellipse cx="100" cy="94" rx="58" ry="52" fill="url(#g5)"/>
      <ellipse cx="62" cy="106" rx="16" ry="18" fill="#fff"/>
      <ellipse cx="138" cy="106" rx="16" ry="18" fill="#fff"/>
      <circle class="eye" cx="64" cy="108" r="8" fill="#4a3520"/>
      <circle class="eye" cx="136" cy="108" r="8" fill="#4a3520"/>
      <circle cx="67" cy="105" r="2.8" fill="#fff"/><circle cx="139" cy="105" r="2.8" fill="#fff"/>
      <path d="M100,116 L107,116 L103,121 Z" fill="#f58a8a"/>
      <path d="M95,124 Q100,129 105,124" stroke="#8a6a3e" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="96" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="150" cy="96" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="100" cy="166" rx="38" ry="28" fill="#f59a23"/>
      <ellipse cx="100" cy="160" rx="22" ry="15" fill="#fff" opacity="0.6"/>
      <path d="M138,158 Q158,156 162,148" stroke="#e08a13" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M162,148 q-3,3 0,6 q3,-3 0,-6" fill="#e08a13"/>
    </g>`;

  const SHIBA = `
    <defs>
      <radialGradient id="g6" cx="40%" cy="35%"><stop offset="0%" stop-color="#e8b56a"/><stop offset="100%" stop-color="#d99a4e"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="42" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M48,58 L42,14 L76,42 Z" fill="#d99a4e"/>
      <path d="M152,58 L158,14 L124,42 Z" fill="#d99a4e"/>
      <ellipse cx="100" cy="96" rx="56" ry="50" fill="url(#g6)"/>
      <path d="M70,118 Q100,138 130,118 Q132,142 100,148 Q68,142 70,118 Z" fill="#fff" opacity="0.9"/>
      <circle class="eye" cx="72" cy="100" r="7.5" fill="#3a2f26"/>
      <circle class="eye" cx="128" cy="100" r="7.5" fill="#3a2f26"/>
      <circle cx="75" cy="97" r="2.6" fill="#fff"/><circle cx="131" cy="97" r="2.6" fill="#fff"/>
      <ellipse cx="100" cy="118" rx="7" ry="6" fill="#3a2f26"/>
      <path d="M93,124 Q100,129 107,124" stroke="#5a4536" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="48" cy="98" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="152" cy="98" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="100" cy="166" rx="40" ry="30" fill="#d99a4e"/>
      <ellipse cx="100" cy="158" rx="24" ry="16" fill="#fff" opacity="0.6"/>
      <path d="M140,160 Q160,152 162,142" stroke="#c8893e" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M162,142 q-3,4 0,8 q3,-4 0,-8" fill="#c8893e"/>
    </g>`;

  const PANDA = `
    <defs>
      <radialGradient id="g7" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e8e8ee"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="44" ry="10" fill="rgba(0,0,0,0.10)"/>
    <g>
      <ellipse cx="52" cy="46" rx="16" ry="18" fill="#2b2b30"/>
      <ellipse cx="148" cy="46" rx="16" ry="18" fill="#2b2b30"/>
      <ellipse cx="100" cy="94" rx="60" ry="54" fill="url(#g7)"/>
      <ellipse cx="60" cy="102" rx="14" ry="18" fill="#2b2b30"/>
      <ellipse cx="140" cy="102" rx="14" ry="18" fill="#2b2b30"/>
      <circle class="eye" cx="62" cy="104" r="6.5" fill="#fff"/>
      <circle class="eye" cx="138" cy="104" r="6.5" fill="#fff"/>
      <circle class="eye" cx="63" cy="104" r="4" fill="#2b2b30"/>
      <circle class="eye" cx="139" cy="104" r="4" fill="#2b2b30"/>
      <circle cx="64" cy="102" r="1.6" fill="#fff"/><circle cx="140" cy="102" r="1.6" fill="#fff"/>
      <ellipse cx="100" cy="122" rx="8" ry="6" fill="#2b2b30"/>
      <path d="M92,130 Q100,136 108,130" stroke="#2b2b30" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="46" cy="96" rx="9" ry="6" fill="#ffd0d6" opacity="0.7"/>
      <ellipse cx="154" cy="96" rx="9" ry="6" fill="#ffd0d6" opacity="0.7"/>
      <ellipse cx="100" cy="168" rx="42" ry="30" fill="#2b2b30"/>
      <ellipse cx="100" cy="161" rx="25" ry="17" fill="#f2f2f6"/>
      <ellipse cx="70" cy="176" rx="12" ry="8" fill="#2b2b30"/>
      <ellipse cx="130" cy="176" rx="12" ry="8" fill="#2b2b30"/>
    </g>`;

  const PENGUIN = `
    <defs>
      <radialGradient id="g8" cx="40%" cy="35%"><stop offset="0%" stop-color="#4a5a78"/><stop offset="100%" stop-color="#26334d"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="40" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <ellipse cx="100" cy="92" rx="56" ry="60" fill="url(#g8)"/>
      <ellipse cx="100" cy="116" rx="36" ry="42" fill="#f7f9fc"/>
      <ellipse cx="100" cy="120" rx="26" ry="30" fill="#fff"/>
      <path d="M66,58 Q60,90 68,120 L84,120 Q76,90 78,58 Z" fill="#26334d"/>
      <path d="M134,58 Q140,90 132,120 L116,120 Q124,90 122,58 Z" fill="#26334d"/>
      <circle class="eye" cx="74" cy="88" r="8" fill="#fff"/>
      <circle class="eye" cx="126" cy="88" r="8" fill="#fff"/>
      <circle class="eye" cx="75" cy="89" r="5" fill="#20242e"/>
      <circle class="eye" cx="127" cy="89" r="5" fill="#20242e"/>
      <circle cx="77" cy="87" r="1.8" fill="#fff"/><circle cx="129" cy="87" r="1.8" fill="#fff"/>
      <path d="M92,108 L108,108 L100,116 Z" fill="#f5a623"/>
      <ellipse cx="52" cy="92" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="148" cy="92" rx="8" ry="5" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="78" cy="168" rx="16" ry="10" fill="#f5a623"/>
      <ellipse cx="122" cy="168" rx="16" ry="10" fill="#f5a623"/>
      <path d="M78,178 L62,184 L74,186 Z" fill="#e8931a"/>
      <path d="M122,178 L138,184 L126,186 Z" fill="#e8931a"/>
    </g>`;

  const FOX = `
    <defs>
      <radialGradient id="g9" cx="40%" cy="35%"><stop offset="0%" stop-color="#ff8a4a"/><stop offset="100%" stop-color="#ef6c2a"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="44" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M42,60 L36,12 L72,44 Z" fill="#ef6c2a"/><path d="M158,60 L164,12 L128,44 Z" fill="#ef6c2a"/>
      <path d="M42,40 L40,22 L52,34 Z" fill="#2b2b30"/>
      <path d="M158,40 L160,22 L148,34 Z" fill="#2b2b30"/>
      <ellipse cx="100" cy="96" rx="56" ry="52" fill="url(#g9)"/>
      <path d="M72,116 Q100,140 128,116 Q130,142 100,148 Q70,142 72,116 Z" fill="#fff" opacity="0.92"/>
      <circle class="eye" cx="72" cy="100" r="8" fill="#3a2a1a"/>
      <circle class="eye" cx="128" cy="100" r="8" fill="#3a2a1a"/>
      <circle cx="75" cy="97" r="2.8" fill="#fff"/><circle cx="131" cy="97" r="2.8" fill="#fff"/>
      <ellipse cx="100" cy="118" rx="7" ry="5.5" fill="#3a2a1a"/>
      <path d="M94,125 Q100,130 106,125" stroke="#5a4030" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="98" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="150" cy="98" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="100" cy="168" rx="40" ry="30" fill="#ef6c2a"/>
      <ellipse cx="100" cy="162" rx="24" ry="16" fill="#fff" opacity="0.6"/>
      <path d="M140,158 Q168,150 172,138 Q174,150 168,158 Q152,166 140,158 Z" fill="#ef6c2a"/>
      <path d="M172,138 q2,4 0,8 q4,-2 6,-6 q-4,0 -6,-2 Z" fill="#fff"/>
    </g>`;

  const RABBIT = `
    <defs>
      <radialGradient id="g10" cx="40%" cy="35%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e3dff0"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="40" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <ellipse cx="70" cy="34" rx="15" ry="41" fill="#fbf8ff" stroke="#e0d9ec" stroke-width="1.5" transform="rotate(-8 70 60)"/>
      <ellipse cx="70" cy="40" rx="8" ry="31" fill="#ffc9d2" transform="rotate(-8 70 60)"/>
      <ellipse cx="130" cy="34" rx="15" ry="41" fill="#fbf8ff" stroke="#e0d9ec" stroke-width="1.5" transform="rotate(8 130 60)"/>
      <ellipse cx="130" cy="40" rx="8" ry="31" fill="#ffc9d2" transform="rotate(8 130 60)"/>
      <ellipse cx="100" cy="100" rx="55" ry="51" fill="url(#g10)" stroke="#e0d9ec" stroke-width="1.5"/>
      <circle class="eye" cx="74" cy="100" r="7.5" fill="#3a3436"/>
      <circle class="eye" cx="126" cy="100" r="7.5" fill="#3a3436"/>
      <circle cx="77" cy="97" r="2.6" fill="#fff"/><circle cx="129" cy="97" r="2.6" fill="#fff"/>
      <path d="M100,112 L108,112 L104,118 Z" fill="#ff9eb0"/>
      <path d="M100,118 L100,126 M100,126 L92,130 M100,126 L108,130" stroke="#d98a94" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="52" cy="100" rx="10" ry="7" fill="#ffb6c1" opacity="0.85"/>
      <ellipse cx="148" cy="100" rx="10" ry="7" fill="#ffb6c1" opacity="0.85"/>
      <ellipse cx="100" cy="168" rx="39" ry="29" fill="#f7f3fb" stroke="#e0d9ec" stroke-width="1.5"/>
      <ellipse cx="100" cy="161" rx="21" ry="14" fill="#efe9f5"/>
    </g>`;

  const DRAGON = `
    <defs>
      <radialGradient id="g11" cx="40%" cy="35%"><stop offset="0%" stop-color="#a8e6c8"/><stop offset="100%" stop-color="#7acba2"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="42" ry="9" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M50,52 Q44,22 40,16 Q54,26 62,42 Z" fill="#e8b84a"/>
      <path d="M150,52 Q156,22 160,16 Q146,26 138,42 Z" fill="#e8b84a"/>
      <ellipse cx="100" cy="94" rx="58" ry="54" fill="url(#g11)"/>
      <circle class="eye" cx="70" cy="96" r="10" fill="#fff"/>
      <circle class="eye" cx="130" cy="96" r="10" fill="#fff"/>
      <circle class="eye" cx="71" cy="97" r="6" fill="#3a6b5a"/>
      <circle class="eye" cx="131" cy="97" r="6" fill="#3a6b5a"/>
      <circle cx="73" cy="94" r="2.4" fill="#fff"/><circle cx="133" cy="94" r="2.4" fill="#fff"/>
      <path d="M94,112 L106,112 L100,120 Z" fill="#7acba2"/>
      <path d="M90,120 Q100,126 110,120" stroke="#5a9a7a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M100,124 L100,130 L106,132 L100,128 L94,132 L100,130" fill="#fff"/>
      <ellipse cx="48" cy="94" rx="10" ry="7" fill="#ffb6c1" opacity="0.7"/>
      <ellipse cx="152" cy="94" rx="10" ry="7" fill="#ffb6c1" opacity="0.7"/>
      <ellipse cx="100" cy="166" rx="42" ry="30" fill="#7acba2"/>
      <ellipse cx="100" cy="158" rx="24" ry="16" fill="#fff" opacity="0.5"/>
      <path d="M140,158 Q160,152 166,140" stroke="#7acba2" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M166,140 q-4,2 -2,6 q4,-1 4,-5 q-3,-1 -2,-1 Z" fill="#e8b84a"/>
      <path d="M50,120 Q30,128 36,146" stroke="#7acba2" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>
    </g>`;

  const DINO = `
    <defs>
      <radialGradient id="g12" cx="40%" cy="35%"><stop offset="0%" stop-color="#8fd6a8"/><stop offset="100%" stop-color="#5cb876"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="185" rx="46" ry="10" fill="rgba(0,0,0,0.10)"/>
    <g>
      <path d="M80,40 L92,30 L104,40 Z" fill="#5cb876"/>
      <path d="M92,30 L100,18 L108,30 Z" fill="#5cb876"/>
      <path d="M100,18 L106,8 L114,20 Z" fill="#5cb876"/>
      <ellipse cx="100" cy="92" rx="56" ry="52" fill="url(#g12)"/>
      <ellipse cx="100" cy="112" rx="30" ry="24" fill="#eaf7ee" opacity="0.85"/>
      <circle class="eye" cx="74" cy="94" r="9" fill="#fff"/>
      <circle class="eye" cx="126" cy="94" r="9" fill="#fff"/>
      <circle class="eye" cx="75" cy="95" r="5.5" fill="#2f4a3a"/>
      <circle class="eye" cx="127" cy="95" r="5.5" fill="#2f4a3a"/>
      <circle cx="77" cy="92" r="2" fill="#fff"/><circle cx="129" cy="92" r="2" fill="#fff"/>
      <path d="M100,110 L106,114 L100,118 L94,114 Z" fill="#4a8a5e"/>
      <ellipse cx="50" cy="94" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="150" cy="94" rx="9" ry="6" fill="#ffc4c4" opacity="0.6"/>
      <ellipse cx="100" cy="168" rx="44" ry="30" fill="#5cb876"/>
      <ellipse cx="100" cy="160" rx="26" ry="16" fill="#eaf7ee"/>
      <path d="M142,162 Q162,158 168,148" stroke="#5cb876" stroke-width="10" fill="none" stroke-linecap="round"/>
    </g>`;

  // 角色注册表
  const CHARACTERS = {
    'cat-warrior': { svg: CAT_WARRIOR, name: '猫武士', greet: '我是猫武士喵！' },
    'thorn-dog':   { svg: THORN_DOG,   name: '线刺狗', greet: '我是线刺狗汪！' },
    'orange-cat':  { svg: ORANGE_CAT,  name: '橘猫',   greet: '我是一只暖橘猫~' },
    'shiba':       { svg: SHIBA,       name: '柴犬',   greet: '柴柴向你报到！' },
    'panda':       { svg: PANDA,       name: '熊猫',   greet: '熊猫宝宝来啦~' },
    'penguin':     { svg: PENGUIN,     name: '企鹅',   greet: '企鹅摇摆登场！' },
    'fox':         { svg: FOX,         name: '小狐狸', greet: '狐狸小机灵~' },
    'rabbit':      { svg: RABBIT,      name: '小兔子', greet: '蹦蹦跳跳的小兔~' },
    'dragon':      { svg: DRAGON,      name: '小龙',   greet: '我是薄荷小龙！' },
    'dino':        { svg: DINO,        name: '小恐龙', greet: '恐龙宝宝驾到！' }
  };
  const CHAR_KEYS = Object.keys(CHARACTERS);

window.PET_CHARACTERS = CHARACTERS;
window.PET_CHAR_KEYS = CHAR_KEYS;
