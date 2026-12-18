const home = document.body.id === 'home'
const root = home ? './' : '../'
const paths = {
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M5 21a7 7 0 0 1 14 0',
  menu: 'M3 6h18M3 12h18M3 18h18',
  down: 'M12 4v16m-7-7 7 7 7-7',
  arrow: 'M5 19 19 5M6 5h13v13',
  moon: 'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  sunset: 'M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 6V2M3 7l2 2m14 0 2-2',
}
const icon = (name) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const start = home ? './' : '../index.html'
document.body.insertAdjacentHTML(
  'afterbegin',
  `
<header><div class="wrap bar">
<a class="logo" href="${start}" aria-label="Julian Faller – Startseite"><svg viewBox="0 0 49 32" width="49" fill="currentColor"><path d="M5 1h16v25h-5v5H5v-5H0v-8h7v7h7V7H5zM25 1h23v6H32v6h12v6H32v12h-7z"/></svg></a>
<nav id="links">
<a href="${start}">Start</a><a href="${home ? '' : start}#projekte">Projekte</a>
<a href="${root}html/AboutMe.html">Über mich</a><a href="${root}html/Contact.html">Kontakt</a>
</nav>
<div class="tools"><button class="clock" aria-label="Datum anzeigen" aria-controls="calendar" aria-expanded="false"><time></time></button><div id="calendar" hidden></div>
<button class="round" aria-label="Konto" aria-controls="account" aria-expanded="false">${icon('user')}</button>
<div id="account" hidden><a href="${root}html/Login.html">Login</a><a href="${root}html/Logout.html">Logout</a></div>
<button class="round mobile" aria-label="Menü" aria-controls="links" aria-expanded="false">${icon('menu')}</button>
</div></div></header>`,
)
const menus = document.querySelectorAll('header button')
function closeMenus() {
  menus.forEach((b) => {
    b.setAttribute('aria-expanded', 'false')
    document.getElementById(b.getAttribute('aria-controls')).classList.remove('open')
  })
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('header button')
  const show = b?.getAttribute('aria-expanded') === 'false'
  closeMenus()
  if (show) {
    b.setAttribute('aria-expanded', 'true')
    document.getElementById(b.getAttribute('aria-controls')).classList.add('open')
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenus()
})
function updateClock() {
  const t = document.querySelector('time')
  const now = new Date()
  t.textContent = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
  document.querySelector('#calendar').textContent = now.toLocaleDateString('de-DE', {
    dateStyle: 'full',
  })
}
updateClock()
setInterval(updateClock, 1000)
for (const link of document.querySelectorAll('nav a')) {
  if (home ? link.textContent === 'Start' : link.href === location.href)
    link.setAttribute('aria-current', 'page')
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
if (home) {
  for (const button of document.querySelectorAll('[aria-pressed]')) {
    button.onclick = () => {
      for (const sibling of button.parentElement.children)
        sibling.setAttribute('aria-pressed', sibling === button)
      if (button.title) drawLandscape(button.title)
      else
        for (const card of document.querySelectorAll('.card')) {
          card.hidden = button.textContent !== 'Alle' && button.textContent !== card.dataset.type
        }
    }
  }
}
