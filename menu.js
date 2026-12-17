const menu = document.getElementById('navigation');
const toggle = document.querySelector('.toggle');
toggle.hidden = false;

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});
window.matchMedia('(max-width: 920px)').addEventListener('change', () => setMenu(false));

// Убираем заставку после завершения анимации. При повторном показе
// страницы из кеша браузера она не должна закрывать контент.
const splash = document.querySelector('.splash');
splash.addEventListener('animationend', event => {
  if (event.target === splash) splash.remove();
});
if (matchMedia('(prefers-reduced-motion: reduce)').matches) splash.remove();

const tabs = Array.from(document.querySelectorAll('[role=tab]'));
function selectJob(active) {
  tabs.forEach(tab => {
    const current = tab === active;
    tab.setAttribute('aria-selected', String(current));
    tab.tabIndex = current ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !current;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectJob(tab));
  tab.addEventListener('keydown', event => {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1
    }[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    selectJob(tabs[next]);
    tabs[next].focus();
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.querySelector('.team-link').addEventListener('click', () => {
  document.getElementById('team').showModal();
});
document.querySelectorAll('.apply').forEach(link => link.addEventListener('click', event => {
  const dialog = document.getElementById('application');
  if (!dialog.showModal || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  document.getElementById('chosen').textContent = link.dataset.job;
  document.getElementById('apply-telegram').href = link.href;
  dialog.showModal();
}));

// Ссылку из профиля MAX можно вставить здесь один раз для всех кнопок.
const maxProfile = '';
const maxInfo = document.getElementById('max-info');
const copyStatus = document.getElementById('copy-status');
document.querySelectorAll('[data-max]').forEach(link => {
  if (maxProfile) {
    link.href = maxProfile;
    return;
  }
  link.addEventListener('click', event => {
    if (!maxInfo.showModal) return;
    event.preventDefault();
    copyStatus.textContent = '';
    maxInfo.showModal();
  });
});
const numberField = maxInfo.querySelector('input');
numberField.addEventListener('click', () => numberField.select());
document.getElementById('copy-number').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(numberField.value);
    copyStatus.textContent = 'Номер скопирован';
  } catch {
    numberField.focus();
    numberField.select();
    numberField.setSelectionRange(0, numberField.value.length);
    copyStatus.textContent = 'Номер выделен. Выберите «Копировать».';
  }
});
