/* Discover London: vanilla JavaScript DOM events only. No backend or external libraries. */
'use strict';
// ===== 01. Attraction data =====
const ATTRACTIONS = [
  {
    "id": "big-ben",
    "name": "Big Ben",
    "category": "Landmark",
    "location": "Westminster",
    "short": "See the celebrated clock tower beside Parliament and the River Thames."
  },
  {
    "id": "tower-of-london",
    "name": "Tower of London",
    "category": "History",
    "location": "Tower Hill",
    "short": "Explore a historic fortress famous for its royal past and the Crown Jewels."
  },
  {
    "id": "buckingham-palace",
    "name": "Buckingham Palace",
    "category": "Royalty",
    "location": "St James’s",
    "short": "Discover the royal residence, grand gates and famous ceremonial setting."
  },
  {
    "id": "london-eye",
    "name": "London Eye",
    "category": "Viewpoint",
    "location": "South Bank",
    "short": "Take in sweeping views of the Thames, Westminster and the city skyline."
  },
  {
    "id": "british-museum",
    "name": "British Museum",
    "category": "Museum",
    "location": "Bloomsbury",
    "short": "Discover remarkable collections showing human history across the world."
  },
  {
    "id": "hyde-park",
    "name": "Hyde Park",
    "category": "Park",
    "location": "West London",
    "short": "Relax beside green lawns, winding paths and the Serpentine lake."
  }
];
// ===== 02. Local storage: remember the saved attractions =====
const STORAGE_KEY = 'discoverLondonFavouritesV1';

function getSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(id => ATTRACTIONS.some(a => a.id === id)) : [];
  } catch (error) {
    return []; // Continue to work even if browser storage is unavailable.
  }
}
let saved = getSaved();
function persistSaved() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); }
  catch (error) { /* Favourites will still work until the page reloads. */ }
}
// ===== 03. Favourites: update buttons, counters and click events =====
function updateFavouriteUI() {
  document.querySelectorAll('[data-favourites-count]').forEach(el => { el.textContent = saved.length; });
  document.querySelectorAll('[data-favourite]').forEach(button => {
    const item = ATTRACTIONS.find(x => x.id === button.dataset.favourite);
    if (!item) return;
    const selected = saved.includes(item.id);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? '♥ Remove favourite' : '♡ Add to favourites';
    button.setAttribute('aria-label', (selected ? 'Remove ' : 'Add ') + item.name + (selected ? ' from favourites' : ' to favourites'));
  });
}
function announce(message) {
  const status = document.getElementById('favourites-announcement');
  if (status) status.textContent = message;
}
// Event delegation also handles buttons inserted into the My Places page later.
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-favourite]');
  if (!button) return;
  const item = ATTRACTIONS.find(x => x.id === button.dataset.favourite);
  if (!item) return;
  if (saved.includes(item.id)) { saved = saved.filter(id => id !== item.id); announce(item.name + ' removed from My Places.'); }
  else { saved.push(item.id); announce(item.name + ' added to My Places.'); }
  persistSaved();
  updateFavouriteUI();
  renderFavourites();
});

// ===== 04. Images: load a local photograph or use the online copy =====
function loadOptionalImages(scope = document) {
  scope.querySelectorAll('[data-photo]').forEach(frame => {
    if (frame.querySelector('img')) return;

    // Find the matching entry in photos.js using the local filename.
    const filename = frame.dataset.photo.split('/').pop();
    const photo = PHOTOS[filename];
    const picture = new Image();
    picture.alt = photo ? photo.alt : frame.dataset.alt;
    picture.decoding = 'async';
    let triedOnline = false;
    let triedOriginal = false;

    // Hide the placeholder only when an image has loaded successfully.
    picture.addEventListener('load', () => {
      frame.prepend(picture);
      frame.classList.add('has-image');
    });

    // Try the online thumbnail, then the original, if a local file is missing.
    picture.addEventListener('error', () => {
      if (!photo) return;
      if (!triedOnline) {
        triedOnline = true;
        picture.src = photo.url;
      } else if (!triedOriginal) {
        triedOriginal = true;
        picture.src = photo.original;
      }
    });

    picture.src = frame.dataset.photo;
  });
}

// ===== 05. Navigation: open an attraction from the dropdown =====
document.querySelectorAll('[data-attraction-select]').forEach(select => {
  const page = location.pathname.split('/').pop();
  if ([...select.options].some(option => option.value === page)) select.value = page;
  select.addEventListener('change', () => { if (select.value) location.href = select.value; });
});

// ===== 06. Search and filter attraction cards =====
const searchInput = document.querySelector('[data-search]');
const categorySelect = document.querySelector('[data-category-filter]');
function filterAttractions() {
  if (!searchInput || !categorySelect) return;
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  let count = 0;
  document.querySelectorAll('[data-attraction-card]').forEach(card => {
    const matchesSearch = card.dataset.searchText.includes(keyword);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    card.hidden = !(matchesSearch && matchesCategory);
    if (!card.hidden) count += 1;
  });
  document.querySelector('[data-results-count]').textContent = count;
  document.querySelector('[data-no-results]').hidden = count > 0;
}
if (searchInput && categorySelect) {
  searchInput.addEventListener('input', filterAttractions);
  categorySelect.addEventListener('change', filterAttractions);
  document.querySelector('[data-reset-filters]').addEventListener('click', () => {
    searchInput.value = '';
    categorySelect.value = 'all';
    filterAttractions();
    searchInput.focus();
  });
}

// ===== 07. My Places: create saved attraction cards in the DOM =====
function renderFavourites() {
  const list = document.querySelector('[data-favourites-list]');
  if (!list) return;
  list.replaceChildren();
  const empty = document.querySelector('[data-favourites-empty]');
  empty.hidden = saved.length > 0;
  saved.forEach(id => {
    const item = ATTRACTIONS.find(x => x.id === id);
    if (!item) return;
    const article = document.createElement('article');
     article.className = 'attraction-card';
    const photo = document.createElement('div');
     photo.className = 'photo-frame card-photo';
    photo.dataset.photo = '../media/images/' + item.id + '.jpg'; photo.dataset.alt = item.name + ' photograph';
    const placeholder = document.createElement('div');
     placeholder.className = 'placeholder';
    const icon = document.createElement('span');
     icon.className = 'placeholder-icon';
     icon.setAttribute('aria-hidden','true');
     icon.textContent = '▧';
    const label = document.createElement('strong');
     label.textContent = 'Photo unavailable';
    const filename = document.createElement('small');
     filename.textContent = 'Add a local photo or check your connection.';
    placeholder.append(icon,label,filename); photo.append(placeholder);
    const copy = document.createElement('div');
     copy.className = 'card-copy';
    const meta = document.createElement('div');
     meta.className='card-meta';
    const tag = document.createElement('span');
    tag.className='tag';
    tag.textContent=item.category;
    const area = document.createElement('span');
    area.className='area';
    area.textContent=item.location;
    meta.append(tag,area);
    const heading=document.createElement('h3');
    heading.textContent=item.name;
    const desc=document.createElement('p');
    desc.textContent=item.short;
    const actions=document.createElement('div');
    actions.className='card-actions';
    const link=document.createElement('a');
    link.className='text-link';
    link.href=item.id+'.html';
    link.textContent='View details →';
    const button=document.createElement('button');
    button.type='button';
    button.className='favourite-button';
    button.dataset.favourite=item.id;
    actions.append(link,button);
    copy.append(meta,heading,desc,actions);
    article.append(photo,copy);
    list.append(article);
    loadOptionalImages(article);
  });
  updateFavouriteUI();
}

// ===== 08. Visitor tips: show and hide content =====
document.querySelectorAll('[data-tips-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const section = document.getElementById(button.getAttribute('aria-controls'));
    const expanded = button.getAttribute('aria-expanded') === 'true';
    section.hidden = expanded;
    button.setAttribute('aria-expanded', String(!expanded));
    button.innerHTML = expanded ? 'Show visitor tips <span aria-hidden="true">＋</span>' : 'Hide visitor tips <span aria-hidden="true">−</span>';
  });
});

// ===== 09. Contact form: validate input without sending a message =====
const form = document.getElementById('contact-form');
if (form) {
  const fields = {
    name: form.elements.namedItem('name'),
    email: form.elements.namedItem('email'),
    message: form.elements.namedItem('message')
  };
  function setFieldError(field, message) {
    const feedback = document.getElementById(field.id.replace('visitor-','') + '-error');
    feedback.textContent = message;
    if (message) field.setAttribute('aria-invalid','true');
    else field.removeAttribute('aria-invalid');
  }
  function validate() {
    let valid = true;
    const name=fields.name.value.trim(), email=fields.email.value.trim(), message=fields.message.value.trim();
    const errors = {
      name: name.length < 2 ? 'Please enter your name (at least 2 characters).' : '',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.',
      message: message.length < 10 ? 'Please enter a message of at least 10 characters.' : ''
    };
    for (const [key,error] of Object.entries(errors)) {
      setFieldError(fields[key],error);
      if (error) valid=false;
    }
    if (!valid) fields[Object.keys(errors).find(key => errors[key])].focus();
    return valid;
  }
  Object.values(fields).forEach(input => input.addEventListener('input', () => {
    setFieldError(input,'');
    const status = document.getElementById('form-status');status.textContent='';status.className='form-status';
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status=document.getElementById('form-status');
    if (!validate()) {
      status.className='form-status error';
      status.textContent='Please correct the highlighted fields and try again.';
      return;
    }
    status.className='form-status success';
    status.textContent='Form checked successfully! This is a demonstration: no message has been sent.';
    form.reset();
  });
}
// ===== 10. Initialise the page after the HTML has loaded =====
loadOptionalImages();
updateFavouriteUI();
renderFavourites();
