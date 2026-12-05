const games = [
  {
    id: 'seraphim',
    title: 'Seraphim',
    type: 'PRECISION PLATFORMER',
    description: 'A fast-paced, precision platformer about an angel with a past to outrun. Master tight movement, find your way through impossible spaces, and uncover the darker side of the heavens.',
    tags: ['STEAM', 'PLATFORMER', '2024'],
    image: 'assets/seraphim.svg',
    imageAlt: 'A winged halo above a sharp, angular celestial landscape',
    background: '#d9c6ff',
    links: [
      { label: 'View on Steam', href: 'https://store.steampowered.com/app/2594690/Seraphim/', primary: true },
      { label: 'Project page', href: 'https://lukeray.itch.io/seraphim' }
    ]
  },
  {
    id: 'cas',
    title: '⬤ ➛ ■',
    type: 'GAME JAM PROJECT',
    description: 'A compact game-jam project made with Harry Rayfield for GMTK Game Jam 2025. A little experiment with a title that is best written in symbols.',
    tags: ['ITCH.IO', 'GMTK JAM 2025', 'WITH HARRY RAYFIELD'],
    image: 'assets/circle-arrow-square.svg',
    imageAlt: 'A black circle, arrow and square arranged in a row',
    background: '#ffd7e4',
    links: [
      { label: 'Play / download', href: 'https://lukeray.itch.io/c', primary: true }
    ]
  },
  {
    id: 'man-maker',
    title: 'Man Maker',
    type: 'AUTOMATION PUZZLE',
    description: 'Build a little factory out of cannons, trampolines and conveyors. Turn simple shapes into men, get them to the exit, and solve each level while spending as little as possible.',
    tags: ['PLAY IN BROWSER', 'PUZZLE', 'UNITY'],
    image: 'assets/man-maker.svg',
    imageAlt: 'A playful factory machine making a row of little figures',
    background: '#ffd866',
    links: [
      { label: 'Play on itch.io', href: 'https://lukeray.itch.io/man-maker', primary: true }
    ]
  },
  {
    id: 'cosmo-crates',
    title: 'Cosmo Crates',
    type: 'EXPLOSIVE BLOCK PUSHER',
    description: 'An extra-explosive block pusher, made with Henkray and Adastra for Brackeys Game Jam 2025.2. A small puzzle project with a suitably big boom.',
    tags: ['PLAY IN BROWSER', 'PUZZLE', 'GAME JAM'],
    image: 'assets/cosmo-crates.svg',
    imageAlt: 'A space crate with a small explosive starburst',
    background: '#c5e7df',
    links: [
      { label: 'Play on itch.io', href: 'https://lukeray.itch.io/cosmo-crates', primary: true },
      { label: 'Solutions', href: 'https://www.youtube.com/watch?v=jJnrX_X4IQo' }
    ]
  }
];

const tabs = Array.from(document.querySelectorAll('.game-tab'));
const previousButton = document.getElementById('game-prev');
const nextButton = document.getElementById('game-next');
const count = document.getElementById('game-count');
const panel = document.getElementById('game-panel');
const artFrame = document.getElementById('game-art-frame');
const art = document.getElementById('game-art');
const title = document.getElementById('game-title');
const type = document.getElementById('game-type');
const description = document.getElementById('game-description');
const tags = document.getElementById('game-tags');
const links = document.getElementById('game-links');
const artIndex = document.getElementById('art-index');
let activeGame = 0;

function renderGame(index, moveFocus = false) {
  activeGame = (index + games.length) % games.length;
  const game = games[activeGame];
  const activeTab = tabs[activeGame];

  tabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === activeGame;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  panel.setAttribute('aria-labelledby', activeTab.id);
  artFrame.style.backgroundColor = game.background;
  art.alt = game.imageAlt;
  art.src = game.image;
  title.textContent = game.title;
  type.textContent = game.type;
  description.textContent = game.description;
  artIndex.textContent = `GAME ${String(activeGame + 1).padStart(2, '0')}`;
  count.innerHTML = `${String(activeGame + 1).padStart(2, '0')} <i>/</i> ${String(games.length).padStart(2, '0')}`;

  tags.replaceChildren(...game.tags.map((tag) => {
    const item = document.createElement('span');
    item.textContent = tag;
    return item;
  }));

  links.replaceChildren(...game.links.map((link) => {
    const anchor = document.createElement('a');
    anchor.className = link.primary ? 'button button-dark' : 'text-link';
    anchor.href = link.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.append(document.createTextNode(link.label + ' '));
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    anchor.append(arrow);
    return anchor;
  }));

  if (moveFocus) activeTab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => renderGame(index));
  tab.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderGame(activeGame + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderGame(activeGame - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      renderGame(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      renderGame(games.length - 1, true);
    }
  });
});

previousButton.addEventListener('click', () => renderGame(activeGame - 1));
nextButton.addEventListener('click', () => renderGame(activeGame + 1));

renderGame(0);
