import { esc } from '../utils/dom.js';
import { icon } from '../assets/art.js';

/** Page title with an optional subtitle and an optional control (markup) on the right, such as the season chip. */
export function pageHeader(title, subtitle = '', action = '') {
  return `<header class="page-head">
    <div class="page-head__text"><h1>${esc(title)}</h1>${subtitle ? `<p class="muted">${esc(subtitle)}</p>` : ''}</div>
    ${action}
  </header>`;
}

export function backLink(href, label) {
  return `<a class="back" href="${href}">${icon('back', 'ico')}<span>${esc(label)}</span></a>`;
}
