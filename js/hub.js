/* The reception on the home page: two questions — what the visitor came for and what they need — and the answer is a
   link to the right page or channel. Without JavaScript the three project links work as usual. */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);

const PROJECTS = {
  arsound: {
    intents: [
      { label: 'Скачать APK', href: 'https://t.me/arsound_git', external: true },
      { label: 'Что умеет', href: 'arsound.html#features' },
      { label: 'Как установить', href: 'arsound.html#install' },
    ],
  },
  arwi: {
    intents: [
      { label: 'Попробовать демо', href: 'demo.html' },
      { label: 'Узнать о приложении', href: 'arwi.html' },
      { label: 'Когда выйдет', href: 'articles.html#steam' },
      { label: 'Следить за новостями', href: 'https://t.me/ArWiApp', external: true },
    ],
  },
  rimworld: {
    intents: [
      { label: 'Скачать моды', href: 'rimworld.html#mods' },
      { label: 'Про ArPerfidy', href: 'rimworld.html#perfidy' },
      { label: 'Steam Workshop', href: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3840249909', external: true },
    ],
  },
};

const recv = $('#recv');
if (!recv) return;
const projects = $('#recvProjects');
const intentBox = $('#recvIntent');
const intents = $('#recvIntents');
const go = $('#recvGo');
const reset = $('#recvReset');
const projectButtons = [...projects.querySelectorAll('.recv-proj')];
let project = null;
let intent = null;

function pickIntent(button) {
  intent = button;
  intents.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === button));
  go.href = button.dataset.href;
  if (button.dataset.external === '1') { go.target = '_blank'; go.rel = 'noopener'; }
  else { go.removeAttribute('target'); go.removeAttribute('rel'); }
}

function showProject(key) {
  const data = PROJECTS[key];
  if (!data) return;
  project = key;
  projectButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.project === key)));
  intents.innerHTML = '';
  data.intents.forEach((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = item.label;
    b.dataset.href = item.href;
    if (item.external) b.dataset.external = '1';
    b.addEventListener('click', () => pickIntent(b));
    intents.appendChild(b);
    if (i === 0) pickIntent(b);
  });
  projects.classList.add('picked');
  intentBox.hidden = false;
  // the English list is translated by i18n.js through its MutationObserver; this makes the first click in English mode
  // wait for nothing, because the observer runs right after this script in the same task only for nodes added before it.
}

function resetChoice() {
  project = null;
  intent = null;
  intentBox.hidden = true;
  projects.classList.remove('picked');
  projectButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
  intents.innerHTML = '';
}

projectButtons.forEach(button => {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', event => {
    event.preventDefault();
    showProject(button.dataset.project);
  });
});
if (reset) reset.addEventListener('click', () => { resetChoice(); projectButtons[0]?.focus(); });
if (recv) recv.addEventListener('keydown', event => { if (event.key === 'Escape' && project) resetChoice(); });
})();
