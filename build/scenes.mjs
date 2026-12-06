// Bespoke editorial scenes, one per drawn story (1-13), authored at 329x92.
// Mode A (cards 5,6,7,8,13): data-viz infographics with bold callouts.
// Mode B (heroes 1-3, mediums 4,9,10,11,12): layered atmospheric vectors
// with gradient skies, three depth layers and atmospheric light.

const F = 'font-family="Liberation Sans, Arial, sans-serif"';

const S = {
  scene_01: `
    <defs><linearGradient id="g1sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F7C873"/><stop offset="0.55" stop-color="#F2A65A"/>
      <stop offset="1" stop-color="#D96C47"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g1sky)"/>
    <circle cx="286" cy="24" r="15" fill="#FDE9C0" opacity="0.9"/>
    <path d="M0,62 L52,38 L104,54 L168,32 L236,52 L329,36 L329,92 L0,92 Z" fill="#8A6D4F" opacity="0.75"/>
    <path d="M0,76 L70,56 L150,70 L228,54 L329,68 L329,92 L0,92 Z" fill="#5C6B46"/>
    <path d="M30,80 l13,-11 l13,11 Z" fill="#4A3423"/><rect x="35" y="80" width="16" height="10" fill="#E8D9B8"/>
    <path d="M66,82 l11,-9 l11,9 Z" fill="#4A3423"/><rect x="70" y="82" width="14" height="8" fill="#E8D9B8"/>
    <path d="M150,90 L158,60 L166,90 Z" fill="#A67C1A"/><rect x="146" y="88" width="24" height="4" fill="#6B4E12"/>
    <path d="M44,24 L116,15 L132,21 L118,28 L70,32 L54,39 L57,30 Z" fill="#26303E"/>
    <path d="M82,17 L95,5 L103,6 L97,17 Z" fill="#3A4656"/>
    <g fill="#1E293B"><ellipse cx="152" cy="40" rx="3.6" ry="6.4" transform="rotate(24 152 40)"/>
    <ellipse cx="184" cy="48" rx="3.6" ry="6.4" transform="rotate(24 184 48)"/></g>
    <path d="M196,90 q3,-20 10,-26 q2,11 8,13 q8,-7 6,-18 q13,11 8,31 Z" fill="#D94F1E"/>
    <path d="M204,90 q2,-11 6,-14 q4,6 8,7 q3,3 1,7 Z" fill="#F4C430"/>
    <ellipse cx="220" cy="50" rx="20" ry="8" fill="#4A3A33" opacity="0.55"/>
    <ellipse cx="246" cy="40" rx="15" ry="6" fill="#4A3A33" opacity="0.4"/>
    <path d="M0,92 L0,86 Q90,80 180,86 T329,84 L329,92 Z" fill="#2E3B26"/>`,
  scene_02: `
    <defs><linearGradient id="g2sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#B9CFDE"/><stop offset="1" stop-color="#E4EBE2"/></linearGradient>
    <radialGradient id="g2fire" cx="0.5" cy="0.6" r="0.55">
      <stop offset="0" stop-color="#FBBF24"/><stop offset="0.55" stop-color="#E25822"/>
      <stop offset="1" stop-color="#991B1B" stop-opacity="0"/></radialGradient></defs>
    <rect width="329" height="92" fill="url(#g2sky)"/>
    <path d="M0,92 L0,40 L74,12 L152,30 L234,8 L329,36 L329,92 Z" fill="#71835F"/>
    <path d="M0,92 L0,58 L60,38 L120,52 L120,92 Z" fill="#57684A"/>
    <path d="M214,92 L214,50 L272,34 L329,52 L329,92 Z" fill="#57684A"/>
    <path d="M98,92 L98,54 Q164,16 230,54 L230,92 Z" fill="#5B6672"/>
    <path d="M112,92 L112,58 Q164,28 216,58 L216,92 Z" fill="#141A22"/>
    <ellipse cx="196" cy="66" rx="34" ry="24" fill="url(#g2fire)"/>
    <rect x="0" y="86" width="329" height="6" fill="#2B333D"/>
    <line x1="0" y1="89" x2="329" y2="89" stroke="#F8FAFC" stroke-width="1.8" stroke-dasharray="11 8"/>
    <rect x="132" y="62" width="58" height="23" rx="4" fill="#1D4E89"/>
    <rect x="138" y="67" width="10" height="8" fill="#BFE0F2"/><rect x="152" y="67" width="10" height="8" fill="#BFE0F2"/>
    <rect x="166" y="67" width="10" height="8" fill="#F59E0B"/>
    <circle cx="145" cy="86" r="4.6" fill="#10151C"/><circle cx="178" cy="86" r="4.6" fill="#10151C"/>
    <ellipse cx="206" cy="34" rx="19" ry="7.5" fill="#3E4750" opacity="0.7"/>
    <ellipse cx="182" cy="44" rx="13" ry="5.5" fill="#55606A" opacity="0.6"/>
    <g fill="#33502A"><path d="M28,58 l7,-19 l7,19 Z"/><path d="M48,64 l6,-15 l6,15 Z"/>
    <path d="M278,60 l7,-19 l7,19 Z"/><path d="M298,66 l6,-15 l6,15 Z"/></g>`,
  scene_03: `
    <defs><linearGradient id="g3sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F6D9A8"/><stop offset="1" stop-color="#EFBE7E"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g3sky)"/>
    <circle cx="38" cy="20" r="14" fill="#F59E0B" opacity="0.9"/>
    <path d="M0,66 L84,40 L166,58 L244,36 L329,56 L329,92 L0,92 Z" fill="#C79A5E"/>
    <path d="M0,80 L120,66 L240,76 L329,68 L329,92 L0,92 Z" fill="#A87C46"/>
    <g stroke="#2E3742" stroke-width="4"><line x1="150" y1="84" x2="172" y2="26"/>
    <line x1="196" y1="84" x2="176" y2="26"/><line x1="158" y1="62" x2="190" y2="62"/>
    <line x1="164" y1="44" x2="184" y2="44"/></g>
    <circle cx="174" cy="24" r="6.5" fill="none" stroke="#2E3742" stroke-width="3"/>
    <line x1="174" y1="30" x2="174" y2="66" stroke="#2E3742" stroke-width="1.8"/>
    <rect x="164" y="66" width="20" height="12" fill="#7C4A21"/>
    <rect x="138" y="82" width="70" height="7" fill="#46525F"/>
    <rect x="228" y="68" width="44" height="15" fill="#A34E08"/>
    <path d="M272,83 L272,70 L286,70 L294,77 L294,83 Z" fill="#7C3A06"/>
    <circle cx="239" cy="85" r="5.6" fill="#141A22"/><circle cx="282" cy="85" r="5.6" fill="#141A22"/>
    <g stroke="#5B6672" stroke-width="1.5"><line x1="6" y1="80" x2="118" y2="76"/>
    <line x1="18" y1="72" x2="18" y2="86"/><line x1="50" y1="71" x2="50" y2="85"/>
    <line x1="82" y1="70" x2="82" y2="84"/></g>
    <path d="M0,92 L0,88 Q110,82 220,87 T329,86 L329,92 Z" fill="#7A5A30"/>`,
  scene_04: `
    <defs><linearGradient id="g4sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12263F"/><stop offset="1" stop-color="#2A4A6B"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g4sky)"/>
    <g fill="#F8FAFC"><circle cx="28" cy="12" r="1.5"/><circle cx="92" cy="8" r="1.2"/>
    <circle cx="214" cy="10" r="1.4"/><circle cx="302" cy="16" r="1.2"/><circle cx="152" cy="18" r="1.1"/></g>
    <path d="M0,92 L0,58 L30,58 L30,46 L56,46 L56,64 L88,64 L88,40 L118,40 L118,66 L214,66 L214,50 L246,50 L246,62 L284,62 L284,42 L329,42 L329,92 Z" fill="#1B2F47"/>
    <path d="M130,92 L130,66 a34,20 0 0 1 68,0 L198,92 Z" fill="#0D1B2C"/>
    <path d="M146,66 a18,13 0 0 1 36,0 Z" fill="#C9A227"/>
    <line x1="164" y1="42" x2="164" y2="54" stroke="#C9A227" stroke-width="3"/>
    <g fill="#F4C430"><rect x="38" y="52" width="5" height="6"/><rect x="96" y="48" width="5" height="6"/>
    <rect x="104" y="58" width="5" height="6"/><rect x="222" y="56" width="5" height="6"/>
    <rect x="292" y="50" width="5" height="6"/><rect x="140" y="74" width="5" height="6"/>
    <rect x="182" y="74" width="5" height="6"/></g>
    <g stroke="#F87171" stroke-width="2"><line x1="36" y1="6" x2="94" y2="36"/>
    <line x1="254" y1="4" x2="214" y2="34"/></g>
    <g fill="#E2E8F0"><path d="M94,36 l10,3 l-8,5 Z"/><path d="M214,34 l-10,2 l7,6 Z"/></g>
    <g fill="#FBBF24"><circle cx="120" cy="26" r="3.8"/><circle cx="198" cy="22" r="3.2"/>
    <circle cx="160" cy="15" r="2.8"/></g>
    <g stroke="#7DD3FC" stroke-width="1.5" fill="none" opacity="0.85"><path d="M120,26 L102,62"/>
    <path d="M198,22 L218,60"/><path d="M160,15 L162,40"/></g>
    <path d="M0,92 L329,92 L329,86 Q220,80 110,85 T0,84 Z" fill="#081222"/>`,
  scene_05: `
    <rect width="329" height="92" fill="#FAF3E3"/>
    <g stroke="#E3D9BE" stroke-width="1"><line x1="84" y1="14" x2="84" y2="76"/>
    <line x1="84" y1="76" x2="232" y2="76"/></g>
    <rect x="96" y="42" width="30" height="34" fill="#D97706"/>
    <rect x="136" y="34" width="30" height="42" fill="#B91C1C"/>
    <rect x="176" y="22" width="30" height="54" fill="#475569"/>
    <path d="M96,38 L151,28 L206,18" stroke="#991B1B" stroke-width="2.4" fill="none"/>
    <g transform="translate(278,48)">
      <rect x="-28" y="-26" width="56" height="54" rx="4" fill="#FFFFFF" stroke="#C8C2B4"/>
      <rect x="-6" y="-17" width="12" height="30" fill="#B91C1C"/>
      <rect x="-15" y="-8" width="30" height="12" fill="#B91C1C"/>
      <rect x="-20" y="19" width="40" height="4" fill="#D6D0BE"/>
    </g>`,
  scene_06: `
    <defs><linearGradient id="g6fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#DC2626" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#DC2626" stop-opacity="0.02"/></linearGradient></defs>
    <rect width="329" height="92" fill="#0F172A"/>
    <g stroke="#263449" stroke-width="1"><line x1="0" y1="23" x2="329" y2="23"/>
    <line x1="0" y1="46" x2="329" y2="46"/><line x1="0" y1="69" x2="329" y2="69"/>
    <line x1="66" y1="0" x2="66" y2="92"/><line x1="132" y1="0" x2="132" y2="92"/>
    <line x1="198" y1="0" x2="198" y2="92"/></g>
    <path d="M14,16 L70,24 L118,20 L166,38 L214,52 L262,74 L262,92 L14,92 Z" fill="url(#g6fill)"/>
    <path d="M14,16 L70,24 L118,20 L166,38 L214,52 L262,74" stroke="#F87171" stroke-width="3.2" fill="none"/>
    <circle cx="262" cy="74" r="4.4" fill="#F87171"/>
    <path d="M238,52 L268,80 L252,80 L262,92 L232,66 L246,66 Z" fill="#DC2626"/>`,
  scene_07: `
    <defs><linearGradient id="g7bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F3E2BC"/><stop offset="1" stop-color="#BFE3DE"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g7bg)"/>
    <circle cx="300" cy="16" r="12" fill="#F4C430"/>
    <rect y="76" width="329" height="16" fill="#A16207" opacity="0.55"/>
    <rect x="42" y="42" width="40" height="36" rx="4" fill="#15803D"/>
    <ellipse cx="62" cy="42" rx="20" ry="5.5" fill="#166534"/><ellipse cx="62" cy="42" rx="8.5" ry="2.8" fill="#052E16"/>
    <rect x="98" y="42" width="40" height="36" rx="4" fill="#B91C1C"/>
    <ellipse cx="118" cy="42" rx="20" ry="5.5" fill="#991B1B"/><ellipse cx="118" cy="42" rx="8.5" ry="2.8" fill="#450A0A"/>
    <rect x="154" y="42" width="40" height="36" rx="4" fill="#1D4ED8"/>
    <ellipse cx="174" cy="42" rx="20" ry="5.5" fill="#1E40AF"/><ellipse cx="174" cy="42" rx="8.5" ry="2.8" fill="#172554"/>
    <path d="M84,8 Q104,14 116,34" stroke="#475569" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
    <circle cx="118" cy="26" r="7" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
    <g fill="#10233F"><circle cx="238" cy="52" r="9"/><path d="M224,78 a14,12 0 0 1 28,0 Z"/>
    <circle cx="272" cy="56" r="8"/><path d="M260,78 a12,10 0 0 1 24,0 Z"/>
    <circle cx="302" cy="50" r="9"/><path d="M288,78 a14,12 0 0 1 28,0 Z"/></g>`,
  scene_08: `
    <rect width="329" height="92" fill="#1E293B"/>
    <path d="M14,26 L84,10 L154,26 Z" fill="#0B1220"/>
    <rect x="10" y="26" width="148" height="6" fill="#334155"/>
    <g fill="#CBD5E1"><rect x="22" y="32" width="11" height="42"/><rect x="48" y="32" width="11" height="42"/>
    <rect x="74" y="32" width="11" height="42"/><rect x="100" y="32" width="11" height="42"/>
    <rect x="126" y="32" width="11" height="42"/></g>
    <rect x="8" y="74" width="152" height="6" fill="#334155"/>
    <rect x="2" y="80" width="164" height="5" fill="#475569"/>
    <line x1="182" y1="14" x2="182" y2="80" stroke="#475569" stroke-width="1.4"/>
    <text x="196" y="58" ${F} font-size="34" font-weight="800" fill="#FFFFFF">1961</text>`,
  scene_09: `
    <defs><linearGradient id="g9sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F2C894"/><stop offset="1" stop-color="#DCE9EE"/></linearGradient>
    <linearGradient id="g9sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1D6E96"/><stop offset="1" stop-color="#0B3D5C"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g9sky)"/>
    <circle cx="36" cy="18" r="12" fill="#F6B73C"/>
    <path d="M210,58 L262,44 L329,54 L329,66 L210,66 Z" fill="#8A7A5E" opacity="0.8"/>
    <path d="M0,66 Q42,59 84,66 T168,66 T252,66 T329,66 L329,92 L0,92 Z" fill="url(#g9sea)"/>
    <path d="M0,78 Q42,72 84,78 T168,78 T252,78 T329,78" stroke="#8FC7DE" stroke-width="2.6" fill="none"/>
    <path d="M62,68 L82,52 L250,52 L272,68 Z" fill="#6E2A10"/>
    <rect x="94" y="42" width="32" height="10" fill="#8F3A14"/><rect x="134" y="42" width="32" height="10" fill="#8F3A14"/>
    <rect x="174" y="42" width="32" height="10" fill="#8F3A14"/>
    <rect x="224" y="30" width="22" height="22" fill="#F4F1E8"/><rect x="228" y="34" width="14" height="6" fill="#2E3742"/>
    <path d="M296,4 Q266,16 242,40" stroke="#C22E1F" stroke-width="2.6" fill="none" stroke-dasharray="5 4"/>
    <path d="M218,52 q3,-15 8,-19 q2,8 7,10 q6,-5 5,-13 q10,8 6,22 Z" fill="#D94F1E"/>
    <path d="M224,52 q2,-8 5,-11 q3,5 6,6 q2,2 0,5 Z" fill="#F4C430"/>
    <ellipse cx="236" cy="24" rx="15" ry="6" fill="#4A4440" opacity="0.6"/>
    <path d="M0,92 L0,88 Q90,82 190,87 T329,86 L329,92 Z" fill="#06283F"/>`,
  scene_10: `
    <defs><linearGradient id="g10sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#CDE8EA"/><stop offset="1" stop-color="#EAF3EC"/></linearGradient>
    <linearGradient id="g10sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12809A"/><stop offset="1" stop-color="#0A4A63"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g10sky)"/>
    <path d="M236,60 L282,46 L329,56 L329,68 L236,68 Z" fill="#7E9470" opacity="0.85"/>
    <path d="M0,68 Q42,61 84,68 T168,68 T252,68 T329,68 L329,92 L0,92 Z" fill="url(#g10sea)"/>
    <path d="M14,70 L32,54 L116,54 L132,70 Z" fill="#F7F4EA" stroke="#7A8694"/>
    <rect x="50" y="40" width="34" height="14" fill="#E6E9E4" stroke="#7A8694"/>
    <rect x="14" y="62" width="118" height="5" fill="#B91C1C"/>
    <line x1="67" y1="40" x2="67" y2="24" stroke="#46525F" stroke-width="3"/>
    <path d="M208,70 L224,56 L298,56 L314,70 Z" fill="#F7F4EA" stroke="#7A8694"/>
    <rect x="242" y="42" width="30" height="14" fill="#E6E9E4" stroke="#7A8694"/>
    <rect x="208" y="63" width="106" height="5" fill="#1D4ED8"/>
    <path d="M94,44 Q160,2 238,46" stroke="#2FA8C9" stroke-width="6" fill="none" opacity="0.85"/>
    <path d="M94,48 Q160,10 232,50" stroke="#CDEFF7" stroke-width="3" fill="none"/>
    <g fill="#E6F7FB"><circle cx="150" cy="20" r="3"/><circle cx="188" cy="24" r="2.6"/>
    <circle cx="222" cy="38" r="3"/><circle cx="124" cy="30" r="2.4"/></g>
    <path d="M0,92 L0,88 Q100,82 210,87 T329,86 L329,92 Z" fill="#06334A"/>`,
  scene_11: `
    <defs><radialGradient id="g11bg" cx="0.72" cy="0.42" r="0.9">
      <stop offset="0" stop-color="#1D3355"/><stop offset="1" stop-color="#070E1E"/></radialGradient></defs>
    <rect width="329" height="92" fill="url(#g11bg)"/>
    <g fill="#F8FAFC"><circle cx="24" cy="14" r="1.5"/><circle cx="78" cy="30" r="1.2"/>
    <circle cx="140" cy="10" r="1.4"/><circle cx="302" cy="18" r="1.5"/><circle cx="264" cy="76" r="1.2"/>
    <circle cx="38" cy="74" r="1.3"/><circle cx="196" cy="84" r="1.2"/></g>
    <path d="M30,84 Q140,58 238,66" stroke="#5FA8C9" stroke-width="1.8" fill="none" stroke-dasharray="5 5" opacity="0.8"/>
    <path d="M198,52 L230,34 L264,42 L274,68 L246,86 L208,80 L192,66 Z" fill="#7A7168"/>
    <path d="M198,52 L230,34 L246,44 L222,62 L200,64 Z" fill="#948A7E"/>
    <g fill="#57504A"><circle cx="226" cy="56" r="7.5"/><circle cx="252" cy="70" r="5.6"/><circle cx="212" cy="74" r="4.6"/></g>
    <rect x="94" y="28" width="34" height="20" rx="3" fill="#C9A227"/>
    <path d="M94,38 L54,20 L54,56 L94,48 Z" fill="#1D4E89"/>
    <g stroke="#8FC7DE" stroke-width="1.4"><line x1="67" y1="26" x2="67" y2="51"/>
    <line x1="80" y1="30" x2="80" y2="50"/></g>
    <circle cx="140" cy="38" r="9" fill="#E6E9E4"/><circle cx="140" cy="38" r="4" fill="#2E3742"/>
    <path d="M132,48 L180,60 L208,56" stroke="#E6E9E4" stroke-width="4" fill="none"/>
    <circle cx="208" cy="56" r="4" fill="#F4C430"/>
    <path d="M148,22 q12,-9 24,0" stroke="#7DD3FC" stroke-width="2" fill="none"/>`,
  scene_12: `
    <defs><linearGradient id="g12sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8FA3B5"/><stop offset="1" stop-color="#C7D2D8"/></linearGradient>
    <linearGradient id="g12sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1D6E96"/><stop offset="1" stop-color="#0B3D5C"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g12sky)"/>
    <path d="M0,44 L60,44 L60,30 L110,30 L110,46 L170,46 L170,26 L226,26 L226,44 L329,44 L329,62 L0,62 Z" fill="#6E7E8C" opacity="0.65"/>
    <g stroke="#5B7183" stroke-width="2"><line x1="30" y1="4" x2="22" y2="22"/>
    <line x1="82" y1="2" x2="74" y2="20"/><line x1="142" y1="4" x2="134" y2="22"/>
    <line x1="212" y1="2" x2="204" y2="20"/><line x1="282" y1="4" x2="274" y2="22"/></g>
    <path d="M22,74 L54,42 L86,74 Z" fill="#F7F4EA" stroke="#8A97A3"/>
    <path d="M44,74 L54,58 L64,74 Z" fill="#46525F"/>
    <path d="M102,76 L138,40 L174,76 Z" fill="#F3E5C3" stroke="#8A97A3"/>
    <path d="M127,76 L138,58 L149,76 Z" fill="#46525F"/>
    <path d="M190,74 L222,44 L254,74 Z" fill="#F7F4EA" stroke="#8A97A3"/>
    <path d="M212,74 L222,60 L232,74 Z" fill="#46525F"/>
    <path d="M260,76 L286,52 L312,76 Z" fill="#DCE4EC" stroke="#8A97A3"/>
    <path d="M0,74 Q42,67 84,74 T168,74 T252,74 T329,74 L329,92 L0,92 Z" fill="url(#g12sea)" opacity="0.94"/>
    <path d="M0,84 Q42,78 84,84 T168,84 T252,84 T329,84" stroke="#8FC7DE" stroke-width="2.8" fill="none"/>`,
  scene_13: `
    <defs><linearGradient id="g13fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#DC2626" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#DC2626" stop-opacity="0.03"/></linearGradient></defs>
    <rect width="329" height="92" fill="#16222E"/>
    <g stroke="#2A3B4A" stroke-width="1"><line x1="0" y1="23" x2="329" y2="23"/>
    <line x1="0" y1="46" x2="329" y2="46"/><line x1="0" y1="69" x2="329" y2="69"/></g>
    <path d="M16,80 L70,76 L122,64 L172,46 L222,26 L262,14 L262,92 L16,92 Z" fill="url(#g13fill)"/>
    <path d="M16,80 L70,76 L122,64 L172,46 L222,26 L262,14" stroke="#F87171" stroke-width="3.2" fill="none"/>
    <circle cx="262" cy="14" r="4.2" fill="#F87171"/>
    <rect x="8" y="42" width="172" height="48" fill="#16222E" opacity="0.85"/>
    <text x="16" y="64" ${F} font-size="19" font-weight="800" fill="#FFFFFF">12,550 CASES</text>
    <text x="16" y="85" ${F} font-size="19" font-weight="800" fill="#F87171">6,209 DEAD</text>
    <text x="268" y="86" ${F} font-size="11" font-weight="bold" fill="#94A3B8">WHO</text>`,
  scene_14: `
    <defs><linearGradient id="g14sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E8B27A"/><stop offset="1" stop-color="#C96F4A"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g14sky)"/>
    <circle cx="296" cy="20" r="14" fill="#FDE9C0" opacity="0.9"/>
    <path d="M0,64 L70,44 L150,58 L230,42 L329,56 L329,92 L0,92 Z" fill="#7A6A45" opacity="0.8"/>
    <path d="M0,80 L110,68 L220,76 L329,70 L329,92 L0,92 Z" fill="#5C5136"/>
    <g><path d="M36,78 L58,58 L80,78 Z" fill="#8A5A2B"/><rect x="44" y="78" width="28" height="12" fill="#D9C29A"/>
    <path d="M108,80 L128,62 L148,80 Z" fill="#6E4520"/><rect x="115" y="80" width="26" height="10" fill="#C8AE82"/>
    <path d="M238,78 L260,58 L282,78 Z" fill="#8A5A2B"/><rect x="246" y="78" width="28" height="12" fill="#D9C29A"/></g>
    <path d="M120,80 q3,-18 9,-24 q2,10 7,12 q7,-6 5,-16 q12,10 7,28 Z" fill="#D94F1E"/>
    <path d="M127,80 q2,-10 5,-13 q4,6 7,7 q3,2 1,6 Z" fill="#F4C430"/>
    <ellipse cx="140" cy="42" rx="20" ry="8" fill="#4A3A33" opacity="0.55"/>
    <ellipse cx="168" cy="32" rx="15" ry="6" fill="#4A3A33" opacity="0.4"/>
    <path d="M0,92 L0,88 Q100,82 210,87 T329,86 L329,92 Z" fill="#3A3222"/>`,
  scene_15: `
    <defs><linearGradient id="g15sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#BFE0F2"/><stop offset="1" stop-color="#EAF3EC"/></linearGradient></defs>
    <rect width="329" height="92" fill="url(#g15sky)"/>
    <path d="M0,58 L60,38 L130,52 L210,34 L329,50 L329,92 L0,92 Z" fill="#7E9470" opacity="0.8"/>
    <line x1="164" y1="8" x2="164" y2="66" stroke="#46525F" stroke-width="3.4"/>
    <path d="M164,10 L226,16 L164,26 Z" fill="#F4C430"/>
    <path d="M164,18 L214,21 L164,26 Z" fill="#1D4ED8"/>
    <path d="M164,23 L200,24 L164,26 Z" fill="#B91C1C"/>
    <g fill="#10233F"><circle cx="52" cy="64" r="8"/><path d="M40,88 a12,11 0 0 1 24,0 Z"/>
    <circle cx="92" cy="60" r="9"/><path d="M78,88 a14,12 0 0 1 28,0 Z"/>
    <circle cx="132" cy="66" r="8"/><path d="M120,90 a12,11 0 0 1 24,0 Z"/>
    <circle cx="196" cy="64" r="8"/><path d="M184,88 a12,11 0 0 1 24,0 Z"/>
    <circle cx="236" cy="60" r="9"/><path d="M222,88 a14,12 0 0 1 28,0 Z"/>
    <circle cx="278" cy="66" r="8"/><path d="M266,90 a12,11 0 0 1 24,0 Z"/></g>
    <g stroke="#10233F" stroke-width="4"><line x1="100" y1="70" x2="116" y2="52"/>
    <line x1="228" y1="70" x2="212" y2="52"/></g>
    <path d="M0,92 L0,88 Q110,82 220,87 T329,86 L329,92 Z" fill="#2E4A34"/>`,
};

export function sceneSvg(sceneKey, width, height) {
  const body = S[sceneKey];
  if (!body) throw new Error(`unknown scene ${sceneKey}`);
  const sx = (width / 329).toFixed(4);
  const sy = (height / 92).toFixed(4);
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" aria-hidden="true"><g transform="scale(${sx},${sy})">${body}</g></svg>`;
}
