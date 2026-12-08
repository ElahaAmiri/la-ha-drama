

const movies = [

    {
        id: 1,
        title: "100 Days of Deception",
        year: 2026,
        genre: "History / Romance / Action",
        rating: 8.5,
        description: "A drama in 16 episodes, showing a story of the 1930s.",
        image: "images/100 days of deception kdrama poster.jpg",
        isWatched: true,
        isFavorite: false,
        section: "trending"
    },

    {
        id: 2,
        title: "Baymax",
        year: 2020,
        genre: "Cartoon / Technology",
        rating: 8.1,
        description: "A fun story for technology lovers.",
        image: "images/Baymax is now streaming on Disney + HS.jpg",
        isWatched: false,
        isFavorite: false,
        section: "trending"
    },

    {
        id: 3,
        title: "Action Drama",
        year: 2023,
        genre: "Drama / Action",
        rating: 7.5,
        description: "If you enjoy action scenes, this one is for you.",
        image: "images/388928117806255813.jpg",
        isWatched: false,
        isFavorite: false,
        section: "trending"
    },

    {
        id: 4,
        title: "My Bias My Boss",
        year: 2026,
        genre: "History / Romance / Action",
        rating: 7.5,
        description: "A love triangle between two friends and a fangirl.",
        image: "images/My Bias My Boss Kdrama Poster.jpg",
        isWatched: true,
        isFavorite: true,
        section: "trending"
    },

    {
        id: 5,
        title: "All Of Us Are Dead",
        year: 2024,
        genre: "Zombie / Action / School",
        rating: 6.5,
        description: "A thrilling story set in a school.",
        image: "images/All Of Us Are Dead.jpg",
        isWatched: true,
        isFavorite: false,
        section: "recent"
    },

    {
        id: 6,
        title: "GOAT",
        year: 2026,
        genre: "Animation",
        rating: 5.5,
        description: "A fun film for your free time.",
        image: "images/GOAT 2026.jpg",
        isWatched: false,
        isFavorite: false,
        section: "recent"
    },

    {
        id: 7,
        title: "Romance Drama",
        year: 2025,
        genre: "Drama / Romance",
        rating: 7.5,
        description: "A story about unexpected relationships.",
        image: "images/470978073556050406.jpg",
        isWatched: true,
        isFavorite: false,
        section: "recent"
    },

    {
        id: 8,
        title: "The Remarried Empress",
        year: 2026,
        genre: "Kingdom / Romance",
        rating: 8.5,
        description: "If you can't change the situation, change your future.",
        image: "images/The Remarried Empress Kdrama Poster.jpg",
        isWatched: false,
        isFavorite: true,
        section: "recent"
    }

];


const movieGrids = document.querySelectorAll(".movie-grid");
const searchInput = document.querySelector(".search input");

const favoriteLink = document.querySelector(
    '.links a[href="#"]'
);

const sidebarLinks = document.querySelectorAll(".links a");

const watchedCount = document.querySelector(
    ".endside div:first-child strong"
);

const favoriteCount = document.querySelector(
    ".endside div:nth-child(2) strong"
);

const featuredFavorite = document.querySelector(
    ".featured .favorite-btn"
);

let currentFilter = "all";
let searchText = "";


function createMovieCard(movie) {

    const card = document.createElement("article");
    card.classList.add("movie-card");

    card.dataset.id = movie.id;

  
    const image = document.createElement("img");
    image.src = movie.image;
    image.alt = movie.title;


    const title = document.createElement("h3");
    title.textContent = movie.title;
  
    const meta = document.createElement("p");
    meta.classList.add("movie-meta");
    meta.textContent = movie.year + " · " + movie.genre;
    const description = document.createElement("p");
    description.classList.add("description");
    description.textContent = movie.description;


    const bottom = document.createElement("div");
    bottom.classList.add("movie-bottom");

   
    const rating = document.createElement("span");
    rating.classList.add("rating-small");
    rating.textContent = "★ " + movie.rating + "/10";

    const status = document.createElement("span");
    status.classList.add("status");

    if (movie.isWatched) {
        status.classList.add("watched");
        status.textContent = "Watched";
    } else {
        status.classList.add("to-watch");
        status.textContent = "To Watch";
    }

    
    const watchButton = document.createElement("button");
    watchButton.classList.add("watch-btn");
    watchButton.type = "button";

    watchButton.textContent = movie.isWatched
        ? "Mark as To Watch"
        : "Mark as Watched";
    const favoriteButton = document.createElement("button");
    favoriteButton.classList.add("favorite-btn");
    favoriteButton.type = "button";

    favoriteButton.textContent = movie.isFavorite
        ? "♥ Favorited"
        : "♡ Add to Favorites";

    if (movie.isFavorite) {
        favoriteButton.classList.add("is-favorite");
    }

    bottom.append(rating, status);
    card.append(image, title, meta, description, bottom);
    card.append(watchButton, favoriteButton);

   
    watchButton.addEventListener("click", function() {

        movie.isWatched = !movie.isWatched;

        displayMovies();
    });
  
    favoriteButton.addEventListener("click", function() {

        movie.isFavorite = !movie.isFavorite;

        displayMovies();

    });

    return card;

}

function displayMovies() {

   
    movieGrids.forEach(function(grid) {
        grid.replaceChildren();
    });

    movies.forEach(function(movie) {

        const text = (
            movie.title + " " +
            movie.genre + " " +
            movie.description
        ).toLowerCase();

        const matchesSearch = text.includes(searchText);

        let matchesFilter = true;

        if (currentFilter === "favorites") {
            matchesFilter = movie.isFavorite;
        }

        if (currentFilter === "watched") {
            matchesFilter = movie.isWatched;
        }

        if (currentFilter === "to-watch") {
            matchesFilter = !movie.isWatched;
        }

        if (!matchesSearch || !matchesFilter) {
            return;
        }

        const card = createMovieCard(movie);

        if (movie.section === "trending") {
            movieGrids[0].appendChild(card);
        }

        if (movie.section === "recent") {
            movieGrids[1].appendChild(card);
        }

    });

    updateStats();

}
if (searchInput) {

    searchInput.addEventListener("input", function() {

        searchText = searchInput.value.toLowerCase().trim();

        displayMovies();

    });

}
sidebarLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const name = link.textContent.trim().toLowerCase();

        if (name === "favorites") {

            event.preventDefault();
            currentFilter = "favorites";
           displayMovies();

        }

        if (name === "collection") {event.preventDefault();
            currentFilter = "all";
            displayMovies();

        }

    });

});

function updateStats() {

    const watchedMovies = movies.filter(function(movie) {
        return movie.isWatched;
    });

    const favoriteMovies = movies.filter(function(movie) {
        return movie.isFavorite;
    });

    if (watchedCount) {
        watchedCount.textContent = watchedMovies.length;
    }

    if (favoriteCount) {
        favoriteCount.textContent = favoriteMovies.length;
    }

}


if (featuredFavorite) {

    featuredFavorite.addEventListener("click", function() {

        const icon = featuredFavorite.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-regular");
            icon.classList.toggle("fa-solid");
        }

        featuredFavorite.classList.toggle("is-favorite");

    });

}
displayMovies();

console.log("LA-HA Drama is working!");