const API_KEY = "c9d7cd5a";
const searchInput = document.getElementById("search");
const results = document.getElementById("results");

async function searchMovies(query) {
  if (!query.trim()) {
    results.innerHTML = "";
    return;
  }

  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
    );
    const data = await res.json();

    if (data.Response === "True") {
      results.innerHTML = data.Search.map(
        (movie) => `
            <div class="movie">
              <img src="${movie.Poster}" alt="${movie.Title}">
              <h3>${movie.Title}</h3>
              <p>Рік: ${movie.Year}</p>
              <p>Тип: ${movie.Type}</p>
            </div>
          `
      ).join("");
    } else {
      results.innerHTML = `<div class="error">Фільм не знайдено</div>`;
    }
  } catch (error) {
    results.innerHTML = `<div class="error">Помилка при завантаженні даних. Спробуйте пізніше.</div>`;
    console.error(error);
  }
}

let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => searchMovies(searchInput.value), 500);
});
