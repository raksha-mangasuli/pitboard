/**
 * Static SVG sketches. Colours come from CSS classes (see styles/art.css) so they follow
 * the light and dark themes. `--c` and `--c2` are set per race by the parent element.
 */

/** 48x48 icon per race, keyed by `race.art`. */
export const RACE_ART = {
  sg: '<path class="sk fc2" d="M5 17 Q24 10 43 17 L40 21 L8 21 Z"/><rect class="sk fc" x="10" y="21" width="7" height="19"/><rect class="sk fc" x="20.5" y="21" width="7" height="19"/><rect class="sk fc" x="31" y="21" width="7" height="19"/><path class="sk nf" d="M4 43 Q9 39 14 43 T24 43 T34 43 T44 43"/>',
  us: '<polygon class="sk fc" points="24,9 27.8,19.8 39.2,20.1 30.1,27 33.4,37.9 24,31.4 14.6,37.9 17.9,27 8.8,20.1 20.2,19.8"/><path class="sk nf" d="M12 44 H36"/>',
  mx: '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 14 V36 M24 30 H15 V22 M24 26 H33 V18" style="stroke:var(--fg)" stroke-width="11"/><path d="M24 14 V36 M24 30 H15 V22 M24 26 H33 V18" style="stroke:var(--c)" stroke-width="7"/></g><path class="sk nf" d="M8 44 H40"/>',
  br: '<circle class="sk fc2" cx="31" cy="15" r="7"/><path class="sk nf" d="M31 3 V5 M43 15 H41 M19 15 H21 M40 6 L38.6 7.4 M22 6 L23.4 7.4"/><path class="sk fc" d="M5 42 C5 30 17 27 21 42 Z"/><path class="sk fc" d="M17 42 C19 25 38 25 43 42 Z"/>',
  lv: '<g transform="rotate(-12 24 24)"><rect class="sk fc" x="9" y="9" width="30" height="30" rx="6"/><circle class="fw" cx="17" cy="17" r="2.7"/><circle class="fw" cx="31" cy="17" r="2.7"/><circle class="fw" cx="24" cy="24" r="2.7"/><circle class="fw" cx="17" cy="31" r="2.7"/><circle class="fw" cx="31" cy="31" r="2.7"/></g>',
  qa: '<path class="sk fc2" d="M34 7 A11 11 0 1 0 38 27 A9 9 0 1 1 34 7 Z"/><path class="sk fc" d="M4 42 Q14 28 25 37 T44 35 V45 H4 Z"/>',
  ad: '<path class="sk fc" d="M8 34 H40 L35 41 H13 Z"/><path class="sk nf" d="M24 9 V34"/><path class="sk fc2" d="M24 9 V32 H11 Z"/><path class="sk fw" d="M27 15 V32 H38 Z"/><path class="sk nf" d="M4 45 Q9 42 14 45 T24 45 T34 45 T44 45"/>',
  bh: '<circle class="sk fc2" cx="24" cy="20" r="9"/><path class="sk nf" style="stroke:var(--card)" d="M20 17 Q21.5 15 24 15"/><path class="sk fc" d="M8 31 Q24 47 40 31 Z"/>',
  sa: '<path class="sk nf" d="M24 42 Q22 30 25 17"/><path class="sk fc" d="M25 17 Q14 10 6 18 Q16 15 25 17Z"/><path class="sk fc" d="M25 17 Q36 10 44 18 Q34 15 25 17Z"/><path class="sk fc2" d="M25 17 Q22 7 14 6 Q22 9 25 17Z"/><path class="sk nf" d="M12 44 H36"/>',
  au: '<path class="sk fc" d="M8 36 Q10 14 40 12 Q22 20 20 38 Z"/><circle class="sk fc2" cx="36" cy="34" r="5"/>',
  jp: '<path class="sk fc" d="M4 40 L24 12 L44 40 Z"/><path class="sk fw" d="M17 21 L24 12 L31 21 L27 19 L24 22 L21 19 Z"/><circle class="sk fc2" cx="38" cy="10" r="4.5"/>',
  cn: '<path class="sk nf" d="M24 5 V10"/><ellipse class="sk fc" cx="24" cy="24" rx="12" ry="13"/><path class="sk nf" style="stroke-width:1.5" d="M24 11 V37 M17 13 Q13 24 17 35 M31 13 Q35 24 31 35"/><rect class="sk fc2" x="19" y="9" width="10" height="4" rx="1.5"/><rect class="sk fc2" x="19" y="35" width="10" height="4" rx="1.5"/><path class="sk nf" d="M24 39 V45"/>',
  mi: '<path class="sk fc" d="M7 20 H21 V27 Q21 35 14 35 Q7 35 7 27 Z"/><path class="sk fc" d="M27 20 H41 V27 Q41 35 34 35 Q27 35 27 27 Z"/><path class="sk nf" d="M21 23 Q24 20 27 23"/><circle class="sk fc2" cx="38" cy="10" r="4"/>',
  ca: '<polygon class="sk fc" points="24,6 28,15 35,12 33,22 41,21 36,28 40,32 26,31 26,42 22,42 22,31 8,32 12,28 7,21 15,22 13,12 20,15"/>',
  mc: '<path class="sk fc" d="M8 36 L6 16 L16 25 L24 11 L32 25 L42 16 L40 36 Z"/><path class="sk nf" d="M8 41 H40"/><circle class="sk fc2" cx="24" cy="29" r="2.5"/><circle class="sk fc2" cx="14" cy="31" r="2"/><circle class="sk fc2" cx="34" cy="31" r="2"/>',
  pt: '<path class="sk fc" d="M6 24 Q18 10 32 24 Q18 38 6 24 Z"/><path class="sk fc2" d="M32 24 L43 14 V34 Z"/><circle class="ff" cx="14" cy="22" r="1.6"/>',
  gb: '<path class="sk fc" d="M6 26 Q6 8 24 8 Q42 8 42 26 Q37 22 33 26 Q29 22 24 26 Q19 22 15 26 Q11 22 6 26 Z"/><path class="sk nf" d="M24 26 V38 Q24 42 20 42"/><path class="sk fc2" d="M38 33 q-3 5 0 6.5 q3 -1.5 0 -6.5z"/>',
  at: '<path class="sk fc" d="M3 40 L17 14 L26 30 L31 22 L45 40 Z"/><path class="sk fw" d="M13 21 L17 14 L21 21 L17 19 Z"/><circle class="sk fc2" cx="38" cy="10" r="4"/>',
  be: '<path class="sk fc" d="M24 6 Q38 22 38 29 A14 14 0 0 1 10 29 Q10 22 24 6 Z"/><path class="sk nf" style="stroke:var(--card)" d="M17 30 Q17 35 22 37"/><circle class="sk fc2" cx="39" cy="10" r="3"/>',
  hu: '<rect class="sk fc" x="12" y="14" width="5" height="18"/><rect class="sk fc" x="32" y="14" width="5" height="18"/><path class="sk nf" d="M4 28 Q8 14 14.5 14 Q24 32 34.5 14 Q40 14 44 28"/><path class="sk nf" d="M4 32 H44"/><path class="sk nf" d="M4 43 Q9 40 14 43 T24 43 T34 43 T44 43"/>',
  it: '<path class="sk fc" d="M24 42 L7 14 Q24 5 41 14 Z"/><path class="sk nf" style="stroke-width:4" d="M7 14 Q24 5 41 14"/><circle class="sk fc2" cx="19" cy="21" r="3"/><circle class="sk fc2" cx="29" cy="22" r="3"/><circle class="sk fc2" cx="24" cy="31" r="3"/>',
  es: '<path class="sk fc" d="M24 40 L6 18 A28 28 0 0 1 42 18 Z"/><path class="sk nf" style="stroke-width:1.5" d="M24 40 L15 14 M24 40 L24 10 M24 40 L33 14"/><circle class="sk fc2" cx="24" cy="41" r="3.5"/>',
  az: '<path class="sk fc" d="M24 5 Q36 16 36 29 A12 12 0 0 1 12 29 Q12 22 18 17 Q18 24 22 25 Q20 14 24 5 Z"/><path class="sk fc2" d="M24 40 Q18 40 18 33 Q18 29 22 26 Q24 31 27 30 Q30 33 30 34 Q30 40 24 40Z"/>',
  tr: '<path class="sk nf" d="M24 44 V30"/><path class="sk fc2" d="M24 40 Q14 40 12 30 Q20 31 24 40Z"/><path class="sk fc" d="M13 12 Q13 30 24 31 Q35 30 35 12 L29 17 L24 9 L19 17 Z"/>',
};

/** Wide hero illustration (320x124) shown on Home and Race detail. */
export const SCENE =
  '<svg viewBox="0 0 320 124" aria-hidden="true">' +
  '<circle class="sk fy" cx="268" cy="34" r="18"/>' +
  '<path class="sk nf" d="M268 6 V0 M296 34 H304 M240 34 H232 M288 14 L294 8 M248 14 L242 8" opacity=".5"/>' +
  '<rect x="30" y="34" width="56" height="14" rx="7" style="fill:var(--card)" opacity=".9"/><circle cx="48" cy="34" r="9" style="fill:var(--card)" opacity=".9"/><circle cx="64" cy="32" r="11" style="fill:var(--card)" opacity=".9"/>' +
  '<rect x="150" y="18" width="40" height="11" rx="5.5" style="fill:var(--card)" opacity=".9"/><circle cx="163" cy="18" r="7" style="fill:var(--card)" opacity=".9"/>' +
  '<rect x="0" y="100" width="320" height="24" style="fill:color-mix(in srgb,var(--fg) 16%,var(--card))"/>' +
  '<path d="M0 101 H320" stroke-width="4" style="stroke:var(--c-red)" stroke-dasharray="12 12"/>' +
  '<path d="M0 101 H320" stroke-width="4" style="stroke:var(--card)" stroke-dasharray="12 12" stroke-dashoffset="12"/>' +
  '<path d="M0 113 H320" stroke-width="3" style="stroke:var(--card)" stroke-dasharray="16 12" opacity=".8"/>' +
  '<path class="sk nf" d="M8 62 H36 M0 74 H28 M12 86 H34" opacity=".4"/>' +
  '<svg x="40" y="20" width="240" height="90" viewBox="0 0 280 100">' +
    '<path class="fy" d="M48 78 L48 56 L100 52 L118 38 L138 36 L146 50 L170 54 L262 70 L268 74 L262 80 Z" transform="translate(5 5)"/>' +
    '<rect class="sk fb" x="28" y="32" width="30" height="6" rx="2"/><rect class="sk fb" x="28" y="30" width="4" height="22" rx="1.5"/><path class="sk nf" d="M44 38 V56"/>' +
    '<path class="sk fr" d="M48 78 L48 56 L100 52 L118 38 L138 36 L146 50 L170 54 L262 70 L268 74 L262 80 Z"/>' +
    '<path class="sk nf" d="M62 66 H246" style="stroke:var(--card)" stroke-width="3"/>' +
    '<circle class="sk fb" cx="151" cy="45" r="8"/><path class="sk nf" d="M149 43 Q155 40 159 45"/>' +
    '<path class="sk fb" d="M242 86 H278 V92 H238 Z"/><rect class="sk fb" x="270" y="80" width="4" height="14" rx="1.5"/><path class="sk nf" d="M254 80 V86"/>' +
    '<circle class="sk fk" cx="80" cy="76" r="20"/><circle class="sk fw" cx="80" cy="76" r="9"/><circle class="ff" cx="80" cy="76" r="3"/>' +
    '<circle class="sk fk" cx="232" cy="79" r="17"/><circle class="sk fw" cx="232" cy="79" r="8"/><circle class="ff" cx="232" cy="79" r="2.6"/>' +
  '</svg></svg>';

/** 24x24 UI icons. */
export const ICONS = {
  home: '<path class="icon" d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  standings: '<path class="icon" d="M5 20v-8M12 20V5M19 20v-5"/>',
  calendar: '<rect class="icon" x="4" y="5" width="16" height="15" rx="2.5"/><path class="icon" d="M4 10h16M9 3v4M15 3v4"/>',
  calendarAlert: '<rect class="icon" x="4" y="5" width="16" height="15" rx="2.5"/><path class="icon" d="M4 10h16M9 3v4M15 3v4M12 13v3l2 1"/>',
  close: '<path class="icon" d="M6 6l12 12M18 6L6 18"/>',
  chevronRight: '<path class="icon" d="M9 6l6 6-6 6"/>',
  chevronDown: '<path class="icon" d="M6 9l6 6 6-6"/>',
  check: '<path class="icon" d="M5 12l5 5 9-10"/>',
  back: '<path class="icon" d="M15 6l-6 6 6 6"/>',
};

export function icon(name, className = 'ico') {
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
}
