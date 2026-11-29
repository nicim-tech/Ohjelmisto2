'use strict';

const form = document.querySelector('#search-form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');

form.addEventListener('submit', async (evt) => {

  evt.preventDefault();

  const value = input.value.trim();
  if (value === '') {
    return;
  }

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`
    );
    if (!response.ok) {
      throw new Error(`Virhe haussa: ${response.status}`);
    }

    const tvShows = await response.json();
    console.log(tvShows); 

    showResults(tvShows);
  } catch (error) {
    console.error(error.message);
  }
});

function showResults(tvShows) {

  results.innerHTML = '';

  for (const tvShow of tvShows) {
    const article = document.createElement('article');

    const h2 = document.createElement('h2');
    h2.textContent = tvShow.show.name;

    const a = document.createElement('a');
    a.href = tvShow.show.url;
    a.target = '_blank';
    a.textContent = 'Lisätietoja';


    const img = document.createElement('img');
    img.src = tvShow.show.image?.medium ?? '';
    img.alt = tvShow.show.name;


    const div = document.createElement('div');
    div.innerHTML = tvShow.show.summary ?? '';

    article.append(h2, a, img, div);
    results.append(article);
  }
}