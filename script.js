const movies = [
  { id: 1, title: "Movies 1", genre: "action" },
  { id: 1, title: "Movies 2", genre: "drama" },
  { id: 1, title: "Movies 3", genre: "comedy" },
  { id: 1, title: "Movies 4", genre: "action" },
];

const movieListContainer = document.querySelector("#movieList");
const filterRadio = document.getElementsByName("genre");

function renderMovie(selectGenre) {
  const filResponse =
    selectGenre === "all"
      ? movies
      : movies.filter((movie) => movie.genre === selectGenre);

  const html = filResponse.map(
    (movie) =>
      `
    <li>
    <strong>Id:</strong> ${movie.id}<br>
    <strong>Title:</strong> ${movie.title}<br>
    <strong>Genre:</strong> ${movie.genre}
    <hr>
    </li>
    `
  );

  movieListContainer.innerHTML = html.join(" ");
}

renderMovie("all");

filterRadio.forEach((rbtn) => {
  rbtn.addEventListener("change", function () {
    renderMovie(this.value);
  });
});
