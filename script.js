const API_KEY = 'YOUR_REAL_API_KEY'; // Replace with your TMDB API key
const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=1`;
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

const moviesContainer = document.getElementById('movies-container');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

// Fetch popular movies on page load
getMovies(API_URL);

async function getMovies(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();

    // If no movies are found, just clear the container
    if (!data.results || data.results.length === 0) {
      moviesContainer.innerHTML = ''; // Empty container
      return;
    }

    showMovies(data.results);
  } catch (error) {
    console.error('Error fetching movies:', error);
    moviesContainer.innerHTML = ''; // Clear container on error
  }
}

function showMovies(movies) {
  moviesContainer.innerHTML = '';
  movies.forEach(movie => {
    const { title, poster_path, vote_average, overview } = movie;
    const poster = poster_path 
      ? `https://image.tmdb.org/t/p/w500${poster_path}`
      : 'https://via.placeholder.com/500x750?text=No+Image';

    const movieEl = document.createElement('div');
    movieEl.classList.add('movie-card');
    movieEl.innerHTML = `
      <img src="${poster}" alt="${title}">
      <h3>${title}</h3>
      <p>Rating: ${vote_average}</p>
      <p>${overview}</p>
    `;
    moviesContainer.appendChild(movieEl);
  });
}

// Search functionality
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm !== '') {
    getMovies(SEARCH_API + searchTerm);
    searchInput.value = '';
  } else {
    getMovies(API_URL);
  }
});
