const menuToggle = document.querySelector('#menuToggle');
const primaryNav = document.querySelector('#primaryNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    primaryNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const ideas = {
  create: [
    'Make a mini mood board using colours that match your day.',
    'Design a bookmark with a pattern you have never tried before.',
    'Turn an ordinary notebook cover into something that feels like you.'
  ],
  organise: [
    'Give your desk a five-minute reset. Keep only what helps you focus.',
    'Create a simple weekly list with three priorities for each day.',
    'Sort your notes by colour, subject or whatever makes sense to you.'
  ],
  gift: [
    'Put together a tiny just-because gift for someone who made you smile.',
    'Choose three small things that remind you of a friend.',
    'Make a handmade note to go with your next gift.'
  ],
  play: [
    'Invent a character and give them a name, a colour and a backstory.',
    'Make up a quick drawing challenge using only three shapes.',
    'Pick a favourite character and imagine their dream desk setup.'
  ]
};
let currentMood = 'create';
let previousIdea = -1;
const promptText = document.querySelector('#promptText');

function showIdea() {
  const options = ideas[currentMood];
  let next = Math.floor(Math.random() * options.length);
  if (options.length > 1 && next === previousIdea) next = (next + 1) % options.length;
  previousIdea = next;
  promptText.textContent = options[next];
}

document.querySelectorAll('.mood-button').forEach((button) => {
  button.addEventListener('click', () => {
    currentMood = button.dataset.mood;
    document.querySelectorAll('.mood-button').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    previousIdea = -1;
    showIdea();
  });
});

document.querySelector('#newPrompt')?.addEventListener('click', showIdea);
