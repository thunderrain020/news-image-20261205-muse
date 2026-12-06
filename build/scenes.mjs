// Bespoke flat-vector editorial scenes, one per drawn story (1-13).
// Heroes render at viewBox 328x102, medium cards at 194x54; each scene
// is authored in a 328x102 space and scaled by the viewBox for mediums.

const S = {
  scene_01: `
    <rect width="328" height="102" fill="#FDE8C8"/>
    <circle cx="292" cy="20" r="13" fill="#F4C430"/>
    <path d="M0,78 L60,52 L120,72 L190,48 L260,70 L328,54 L328,102 L0,102 Z" fill="#7A9B6D"/>
    <path d="M0,90 L328,84 L328,102 L0,102 Z" fill="#5C7A52"/>
    <g fill="#8A5A33"><path d="M28,86 l14,-12 l14,12 Z"/><rect x="33" y="86" width="18" height="12" fill="#E8D9B8"/>
    <path d="M66,88 l12,-10 l12,10 Z"/><rect x="70" y="88" width="16" height="10" fill="#E8D9B8"/>
    <path d="M238,86 l14,-12 l14,12 Z"/><rect x="243" y="86" width="18" height="12" fill="#E8D9B8"/></g>
    <path d="M150,96 L158,66 L166,96 Z" fill="#B8860B"/><rect x="146" y="94" width="24" height="5" fill="#8A5A33"/>
    <g><path d="M52,26 L118,18 L132,24 L120,30 L74,34 L58,40 L60,32 Z" fill="#334155"/>
    <path d="M84,20 L96,8 L104,9 L98,20 Z" fill="#475569"/></g>
    <g fill="#1E293B"><ellipse cx="150" cy="44" rx="4" ry="7" transform="rotate(24 150 44)"/>
    <ellipse cx="182" cy="52" rx="4" ry="7" transform="rotate(24 182 52)"/></g>
    <g><path d="M196,92 q4,-18 10,-22 q2,10 8,12 q8,-6 6,-16 q12,10 8,26 Z" fill="#E25822"/>
    <path d="M204,92 q2,-10 6,-13 q4,6 8,7 q3,3 1,6 Z" fill="#F4C430"/></g>
    <ellipse cx="216" cy="58" rx="16" ry="7" fill="#64748B" opacity="0.65"/>
    <ellipse cx="104" cy="80" rx="12" ry="5" fill="#64748B" opacity="0.5"/>`,
  scene_02: `
    <rect width="328" height="102" fill="#DCEAF2"/>
    <path d="M0,102 L0,44 L70,14 L150,34 L230,10 L328,40 L328,102 Z" fill="#6B7F5E"/>
    <path d="M96,102 L96,58 Q164,18 232,58 L232,102 Z" fill="#475569"/>
    <path d="M110,102 L110,62 Q164,30 218,62 L218,102 Z" fill="#111827"/>
    <rect x="0" y="94" width="328" height="8" fill="#334155"/>
    <g stroke="#F8FAFC" stroke-width="2" stroke-dasharray="12 8"><line x1="0" y1="98" x2="328" y2="98"/></g>
    <g><rect x="138" y="66" width="62" height="26" rx="4" fill="#2563EB"/>
    <rect x="144" y="71" width="11" height="9" fill="#BFDBFE"/><rect x="159" y="71" width="11" height="9" fill="#BFDBFE"/>
    <rect x="174" y="71" width="11" height="9" fill="#F59E0B"/>
    <circle cx="152" cy="93" r="5" fill="#111827"/><circle cx="188" cy="93" r="5" fill="#111827"/></g>
    <g><path d="M196,70 q3,-16 9,-20 q2,9 7,11 q7,-5 5,-14 q11,9 7,23 Z" fill="#E25822"/>
    <path d="M202,70 q2,-9 5,-12 q4,5 7,6 q2,3 0,6 Z" fill="#F4C430"/></g>
    <ellipse cx="212" cy="38" rx="18" ry="8" fill="#475569" opacity="0.7"/>
    <ellipse cx="188" cy="48" rx="13" ry="6" fill="#64748B" opacity="0.6"/>
    <g fill="#3F6212"><path d="M30,60 l8,-20 l8,20 Z"/><path d="M52,66 l7,-16 l7,16 Z"/>
    <path d="M272,62 l8,-20 l8,20 Z"/><path d="M294,68 l7,-16 l7,16 Z"/></g>`,
  scene_03: `
    <rect width="328" height="102" fill="#FDEBD0"/>
    <circle cx="36" cy="20" r="14" fill="#F59E0B"/>
    <path d="M0,72 L80,44 L160,64 L240,40 L328,62 L328,102 L0,102 Z" fill="#C99B5F"/>
    <path d="M0,88 L328,82 L328,102 L0,102 Z" fill="#A97C46"/>
    <g stroke="#334155" stroke-width="4"><line x1="150" y1="88" x2="172" y2="30"/>
    <line x1="196" y1="88" x2="176" y2="30"/><line x1="158" y1="66" x2="190" y2="66"/>
    <line x1="164" y1="48" x2="184" y2="48"/></g>
    <circle cx="174" cy="28" r="7" fill="none" stroke="#334155" stroke-width="3"/>
    <rect x="140" y="86" width="68" height="8" fill="#475569"/>
    <g><rect x="228" y="72" width="46" height="16" fill="#B45309"/>
    <path d="M274,88 L274,74 L288,74 L296,82 L296,88 Z" fill="#92400E"/>
    <circle cx="240" cy="90" r="6" fill="#111827"/><circle cx="284" cy="90" r="6" fill="#111827"/></g>
    <g stroke="#64748B" stroke-width="1.6"><line x1="8" y1="84" x2="120" y2="80"/>
    <line x1="20" y1="76" x2="20" y2="90"/><line x1="52" y1="75" x2="52" y2="89"/>
    <line x1="84" y1="74" x2="84" y2="88"/></g>
    <path d="M96,52 q14,-8 26,0 q-13,5 -26,0" fill="#7C4A21"/>`,
  scene_04: `
    <rect width="328" height="102" fill="#1E3A5F"/>
    <g fill="#F8FAFC"><circle cx="30" cy="14" r="1.6"/><circle cx="90" cy="9" r="1.3"/>
    <circle cx="210" cy="12" r="1.5"/><circle cx="300" cy="18" r="1.3"/><circle cx="150" cy="20" r="1.2"/></g>
    <path d="M0,102 L0,64 L34,64 L34,50 L62,50 L62,70 L96,70 L96,44 L128,44 L128,72 L170,72 L170,54 L204,54 L204,68 L244,68 L244,46 L278,46 L278,66 L328,66 L328,102 Z" fill="#0F172A"/>
    <g fill="#F4C430"><rect x="42" y="56" width="5" height="6"/><rect x="104" y="52" width="5" height="6"/>
    <rect x="112" y="62" width="5" height="6"/><rect x="180" y="60" width="5" height="6"/>
    <rect x="252" y="54" width="5" height="6"/><rect x="292" y="74" width="5" height="6"/></g>
    <path d="M146,72 a18,14 0 0 1 36,0 Z" fill="#C9A227"/>
    <line x1="164" y1="46" x2="164" y2="58" stroke="#C9A227" stroke-width="3"/>
    <g stroke="#F87171" stroke-width="2"><line x1="40" y1="8" x2="96" y2="40"/>
    <line x1="250" y1="6" x2="212" y2="38"/></g>
    <g fill="#E2E8F0"><path d="M96,40 l10,3 l-8,5 Z"/><path d="M212,38 l-10,2 l7,6 Z"/></g>
    <g fill="#FBBF24"><circle cx="120" cy="30" r="4"/><circle cx="196" cy="26" r="3.4"/>
    <circle cx="160" cy="18" r="3"/></g>
    <g stroke="#7DD3FC" stroke-width="1.6" fill="none"><path d="M120,30 L104,66"/>
    <path d="M196,26 L214,64"/><path d="M160,18 L162,44"/></g>`,
  scene_05: `
    <rect width="328" height="102" fill="#FEF3C7"/>
    <rect y="80" width="328" height="22" fill="#92400E"/>
    <g><path d="M70,80 L70,44 L78,34 L78,22 L90,22 L90,34 L98,44 L98,80 Z" fill="#166534"/>
    <rect x="74" y="54" width="20" height="16" fill="#FEF9C3"/>
    <path d="M126,80 L126,40 L135,29 L135,16 L148,16 L148,29 L157,40 L157,80 Z" fill="#7C2D12"/>
    <rect x="131" y="50" width="21" height="17" fill="#FEF9C3"/>
    <path d="M186,80 L186,46 L193,37 L193,26 L204,26 L204,37 L211,46 L211,80 Z" fill="#1E40AF"/>
    <rect x="190" y="56" width="17" height="14" fill="#FEF9C3"/></g>
    <g transform="translate(258,52)"><path d="M0,-26 L24,16 L-24,16 Z" fill="#F59E0B" stroke="#92400E" stroke-width="3"/>
    <rect x="-2.4" y="-12" width="4.8" height="15" fill="#111827"/><circle cy="9" r="3" fill="#111827"/></g>
    <path d="M40,80 q6,-12 12,0 Z" fill="#B91C1C"/><circle cx="46" cy="66" r="3" fill="#B91C1C"/>`,
  scene_06: `
    <rect width="328" height="102" fill="#0F172A"/>
    <g stroke="#334155" stroke-width="1"><line x1="0" y1="26" x2="328" y2="26"/>
    <line x1="0" y1="52" x2="328" y2="52"/><line x1="0" y1="78" x2="328" y2="78"/></g>
    <g stroke="#F87171" stroke-width="2"><line x1="52" y1="10" x2="52" y2="42"/>
    <line x1="104" y1="22" x2="104" y2="58"/><line x1="156" y1="36" x2="156" y2="72"/>
    <line x1="208" y1="52" x2="208" y2="88"/></g>
    <g fill="#DC2626"><rect x="42" y="16" width="20" height="20"/><rect x="94" y="30" width="20" height="20"/>
    <rect x="146" y="44" width="20" height="20"/><rect x="198" y="60" width="20" height="20"/></g>
    <path d="M30,14 L120,40 L200,66 L262,88" stroke="#F4C430" stroke-width="3" fill="none"/>
    <path d="M262,88 l-14,-2 l8,10 Z" fill="#F4C430"/>
    <circle cx="292" cy="34" r="19" fill="#F7931A" stroke="#FDE68A" stroke-width="3"/>
    <text x="292" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF">B</text>`,
  scene_07: `
    <rect width="328" height="102" fill="#E0F2FE"/>
    <circle cx="296" cy="18" r="13" fill="#F4C430"/>
    <rect y="82" width="328" height="20" fill="#A16207"/>
    <g><rect x="56" y="46" width="42" height="38" rx="4" fill="#15803D"/>
    <ellipse cx="77" cy="46" rx="21" ry="6" fill="#166534"/><ellipse cx="77" cy="46" rx="9" ry="3" fill="#052E16"/>
    <rect x="143" y="46" width="42" height="38" rx="4" fill="#B91C1C"/>
    <ellipse cx="164" cy="46" rx="21" ry="6" fill="#991B1B"/><ellipse cx="164" cy="46" rx="9" ry="3" fill="#450A0A"/>
    <rect x="230" y="46" width="42" height="38" rx="4" fill="#1D4ED8"/>
    <ellipse cx="251" cy="46" rx="21" ry="6" fill="#1E40AF"/><ellipse cx="251" cy="46" rx="9" ry="3" fill="#172554"/></g>
    <circle cx="164" cy="24" r="7" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
    <path d="M164,31 L164,40" stroke="#64748B" stroke-width="2" stroke-dasharray="3 3"/>
    <g><circle cx="34" cy="58" r="6" fill="#7C4A21"/><path d="M34,64 L34,84 M34,70 L48,58" stroke="#7C4A21" stroke-width="4"/></g>`,
  scene_08: `
    <rect width="328" height="102" fill="#E2E8F0"/>
    <path d="M64,34 L164,12 L264,34 Z" fill="#10233F"/>
    <rect x="58" y="34" width="212" height="7" fill="#334155"/>
    <g fill="#F8FAFC" stroke="#94A3B8"><rect x="74" y="41" width="14" height="40"/>
    <rect x="116" y="41" width="14" height="40"/><rect x="158" y="41" width="14" height="40"/>
    <rect x="200" y="41" width="14" height="40"/><rect x="240" y="41" width="14" height="40"/></g>
    <rect x="52" y="81" width="224" height="7" fill="#334155"/>
    <rect x="42" y="88" width="244" height="6" fill="#64748B"/>
    <g transform="translate(164,26)"><path d="M0,-9 L2.6,-2.8 L9,-2.6 L4,1.6 L5.6,8 L0,4.4 L-5.6,8 L-4,1.6 L-9,-2.6 L-2.6,-2.8 Z" fill="#F4C430"/></g>
    <g stroke="#B91C1C" stroke-width="3"><line x1="292" y1="30" x2="292" y2="78"/>
    <line x1="278" y1="38" x2="306" y2="38"/></g>
    <path d="M266,52 a12,7 0 0 0 24,0 Z" fill="#B91C1C"/>
    <path d="M294,52 a12,7 0 0 0 24,0 Z" fill="#B91C1C" transform="translate(-12,0)"/>`,
  scene_09: `
    <rect width="328" height="102" fill="#BAE6FD"/>
    <circle cx="34" cy="18" r="12" fill="#F4C430"/>
    <path d="M0,74 Q40,66 80,74 T160,74 T240,74 T328,74 L328,102 L0,102 Z" fill="#0369A1"/>
    <path d="M0,86 Q40,79 80,86 T160,86 T240,86 T328,86" stroke="#7DD3FC" stroke-width="3" fill="none"/>
    <g><path d="M66,74 L84,58 L252,58 L272,74 Z" fill="#7C2D12"/>
    <rect x="96" y="48" width="34" height="10" fill="#9A3412"/><rect x="138" y="48" width="34" height="10" fill="#9A3412"/>
    <rect x="180" y="48" width="34" height="10" fill="#9A3412"/>
    <rect x="228" y="36" width="22" height="22" fill="#F8FAFC"/><rect x="232" y="40" width="14" height="6" fill="#334155"/></g>
    <path d="M292,8 Q262,22 238,44" stroke="#DC2626" stroke-width="2.6" fill="none" stroke-dasharray="5 4"/>
    <g><path d="M222,58 q3,-15 8,-19 q2,8 7,10 q6,-5 5,-13 q10,8 6,22 Z" fill="#E25822"/>
    <path d="M228,58 q2,-8 5,-11 q3,5 6,6 q2,2 0,5 Z" fill="#F4C430"/></g>
    <ellipse cx="238" cy="30" rx="14" ry="6" fill="#475569" opacity="0.65"/>`,
  scene_10: `
    <rect width="328" height="102" fill="#CFFAFE"/>
    <path d="M0,76 Q40,68 80,76 T160,76 T240,76 T328,76 L328,102 L0,102 Z" fill="#0E7490"/>
    <g><path d="M18,76 L34,60 L118,60 L132,76 Z" fill="#F8FAFC" stroke="#64748B"/>
    <rect x="52" y="46" width="34" height="14" fill="#E2E8F0" stroke="#64748B"/>
    <rect x="18" y="68" width="114" height="5" fill="#B91C1C"/>
    <line x1="69" y1="46" x2="69" y2="30" stroke="#475569" stroke-width="3"/></g>
    <g><path d="M212,76 L226,62 L300,62 L314,76 Z" fill="#F8FAFC" stroke="#64748B"/>
    <rect x="244" y="48" width="30" height="14" fill="#E2E8F0" stroke="#64748B"/>
    <rect x="212" y="69" width="102" height="5" fill="#1D4ED8"/></g>
    <path d="M96,50 Q160,6 238,52" stroke="#38BDF8" stroke-width="6" fill="none" opacity="0.85"/>
    <path d="M96,54 Q160,16 232,56" stroke="#BAE6FD" stroke-width="3" fill="none"/>
    <g fill="#E0F2FE"><circle cx="150" cy="26" r="3"/><circle cx="186" cy="30" r="2.6"/>
    <circle cx="220" cy="44" r="3"/><circle cx="126" cy="36" r="2.4"/></g>`,
  scene_11: `
    <rect width="328" height="102" fill="#0B1226"/>
    <g fill="#F8FAFC"><circle cx="26" cy="16" r="1.6"/><circle cx="80" cy="34" r="1.3"/>
    <circle cx="140" cy="12" r="1.5"/><circle cx="300" cy="22" r="1.6"/><circle cx="262" cy="70" r="1.3"/>
    <circle cx="40" cy="78" r="1.4"/><circle cx="200" cy="88" r="1.3"/></g>
    <path d="M196,58 L228,40 L262,48 L272,74 L244,92 L206,86 L190,72 Z" fill="#78716C"/>
    <g fill="#57534E"><circle cx="224" cy="62" r="8"/><circle cx="250" cy="76" r="6"/><circle cx="210" cy="80" r="5"/></g>
    <g><rect x="96" y="34" width="34" height="20" rx="3" fill="#C9A227"/>
    <path d="M96,44 L58,26 L58,62 L96,54 Z" fill="#1D4ED8"/>
    <g stroke="#93C5FD" stroke-width="1.4"><line x1="70" y1="32" x2="70" y2="56"/>
    <line x1="82" y1="36" x2="82" y2="55"/></g>
    <circle cx="140" cy="44" r="9" fill="#E2E8F0"/><circle cx="140" cy="44" r="4" fill="#334155"/>
    <path d="M132,54 L178,66 L206,62" stroke="#E2E8F0" stroke-width="4" fill="none"/>
    <circle cx="206" cy="62" r="4" fill="#F4C430"/></g>
    <path d="M150,30 q10,-8 20,0" stroke="#7DD3FC" stroke-width="2" fill="none"/>`,
  scene_12: `
    <rect width="328" height="102" fill="#CBD5E1"/>
    <g stroke="#64748B" stroke-width="2"><line x1="30" y1="6" x2="22" y2="24"/>
    <line x1="80" y1="4" x2="72" y2="22"/><line x1="140" y1="6" x2="132" y2="24"/>
    <line x1="210" y1="4" x2="202" y2="22"/><line x1="280" y1="6" x2="272" y2="24"/></g>
    <g><path d="M24,78 L56,44 L88,78 Z" fill="#F8FAFC" stroke="#94A3B8"/>
    <path d="M46,78 L56,60 L66,78 Z" fill="#475569"/>
    <path d="M104,80 L140,42 L176,80 Z" fill="#FEF3C7" stroke="#94A3B8"/>
    <path d="M129,80 L140,60 L151,80 Z" fill="#475569"/>
    <path d="M192,78 L224,46 L256,78 Z" fill="#F8FAFC" stroke="#94A3B8"/>
    <path d="M214,78 L224,62 L234,78 Z" fill="#475569"/>
    <path d="M262,80 L288,54 L314,80 Z" fill="#E0E7FF" stroke="#94A3B8"/></g>
    <path d="M0,80 Q40,72 80,80 T160,80 T240,80 T328,80 L328,102 L0,102 Z" fill="#0369A1" opacity="0.88"/>
    <path d="M0,90 Q40,84 80,90 T160,90 T240,90 T328,90" stroke="#7DD3FC" stroke-width="3" fill="none"/>`,
  scene_13: `
    <rect width="328" height="102" fill="#ECFDF5"/>
    <path d="M58,18 L96,10 L118,30 L112,58 L92,88 L70,92 L54,64 L44,38 Z" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>
    <circle cx="84" cy="46" r="6" fill="#B91C1C"/>
    <g transform="translate(212,52)">
      <g stroke="#15803D" stroke-width="4"><line x1="0" y1="-34" x2="0" y2="-24"/>
      <line x1="24" y1="-24" x2="17" y2="-17"/><line x1="34" y1="0" x2="24" y2="0"/>
      <line x1="24" y1="24" x2="17" y2="17"/><line x1="0" y1="34" x2="0" y2="24"/>
      <line x1="-24" y1="24" x2="-17" y2="17"/><line x1="-34" y1="0" x2="-24" y2="0"/>
      <line x1="-24" y1="-24" x2="-17" y2="-17"/></g>
      <g fill="#16A34A"><circle cy="-36" r="5"/><circle cx="26" cy="-26" r="5"/><circle cx="36" r="5"/>
      <circle cx="26" cy="26" r="5"/><circle cy="36" r="5"/><circle cx="-26" cy="26" r="5"/>
      <circle cx="-36" r="5"/><circle cx="-26" cy="-26" r="5"/></g>
      <circle r="25" fill="#22C55E"/>
      <path d="M-14,-6 q10,-10 20,0 q10,8 2,16 q-12,8 -22,-2 q-8,-8 0,-14" fill="none" stroke="#14532D" stroke-width="3.4"/>
    </g>
    <g><path d="M292,30 L292,58 L278,84 L306,84 L292,58" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.4"/>
    <path d="M284,72 L300,72 L306,84 L278,84 Z" fill="#0284C7"/></g>`,
};

export function sceneSvg(sceneKey, width, height) {
  const body = S[sceneKey];
  if (!body) throw new Error(`unknown scene ${sceneKey}`);
  const sx = (width / 328).toFixed(4);
  const sy = (height / 102).toFixed(4);
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" aria-hidden="true"><g transform="scale(${sx},${sy})">${body}</g></svg>`;
}
