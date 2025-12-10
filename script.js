const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');

let allMovies = [];

// Render movie list
function renderMovies(moviesToDisplay) {
    movieListDiv.innerHTML = '';

    if (moviesToDisplay.length === 0) {
        movieListDiv.innerHTML = '<p>No movies found.</p>';
        return;
    }

    moviesToDisplay.forEach(movie => {
        const div = document.createElement('div');
        div.classList.add('movie-item');

        div.innerHTML = `
            <p><strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}</p>
            <button onclick="editMoviePrompt('${movie.id}', '${movie.title}', ${movie.year}, '${movie.genre}')">Edit</button>
            <button onclick="deleteMovie(${movie.id})">Delete</button>
        `;

        movieListDiv.appendChild(div);
    });
}

// Fetch all movies
function fetchMovies() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            allMovies = data;
            renderMovies(allMovies);
        });
}

fetchMovies();

// Search functionality
searchInput.addEventListener('input', () => {
    const search = searchInput.value.toLowerCase();

    const filtered = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(search) ||
        movie.genre.toLowerCase().includes(search)
    );

    renderMovies(filtered);
});

// Add movie
form.addEventListener('submit', event => {
    event.preventDefault();

    const newMovie = {
        title: document.getElementById('title').value,
        genre: document.getElementById('genre').value,
        year: parseInt(document.getElementById('year').value)
    };

    fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newMovie)
    })
        .then(res => res.json())
        .then(() => {
            form.reset();
            fetchMovies();
        });
});

// Edit movie
function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
    const newTitle = prompt("New Title:", currentTitle);
    const newYear = prompt("New Year:", currentYear);
    const newGenre = prompt("New Genre:", currentGenre);

    if (newTitle && newYear && newGenre) {
        updateMovie(id, {
            id,
            title: newTitle,
            year: parseInt(newYear),
            genre: newGenre
        });
    }
}

function updateMovie(id, updatedMovie) {
    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(updatedMovie)
    })
        .then(res => res.json())
        .then(() => fetchMovies());
}

// Delete movie
function deleteMovie(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
        .then(() => fetchMovies());
}
