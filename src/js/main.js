		import { ACCESS_KEY } from './config.js';

let currentPage = 1;
let currentQuery = '';

const gallery = document.getElementById('gallery');
const searchBar = document.getElementById('searchBar');
const queryInput = document.getElementById('queryInput');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const pageInfo = document.getElementById('pageInfo');

function fetchImages(page = 1, query = '') {
  let url = '';
  if (query) {
    url = `https://api.unsplash.com/search/photos?page=${page}&query=${query}&per_page=12&client_id=${ACCESS_KEY}`;
  } else {
    url = `https://api.unsplash.com/photos?page=${page}&per_page=12&client_id=${ACCESS_KEY}`;
  }

  fetch(url)
    .then(res => res.json())
    .then(data => {
      let images = query ? data.results : data;
      renderImages(images);
      let canNext = images.length === 12;
      prevBtn.disabled = page === 1;
      nextBtn.disabled = !canNext;
      pageInfo.innerText = `Страница ${page}`;
    });
}

function renderImages(images) {
  gallery.innerHTML = '';
  images.forEach(img => {
    let card = document.createElement('div');
    card.className = 'img-card';
    card.innerHTML = `
      <img src="${img.urls.small}" alt="${img.alt_description || 'Unsplash photo'}"/>
      <div>${img.user.name}</div>
    `;
    gallery.appendChild(card);
  });
}

searchBar.addEventListener('submit', (e) => {
  e.preventDefault();
  currentQuery = queryInput.value;
  currentPage = 1;
  fetchImages(currentPage, currentQuery);
});

prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    fetchImages(currentPage, currentQuery);
  }
});
nextBtn.addEventListener('click', () => {
  currentPage++;
  fetchImages(currentPage, currentQuery);
});

// Инициализация
fetchImages(currentPage, currentQuery);
