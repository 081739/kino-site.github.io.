const similarCards = document.querySelector(".similar_cards")
let year = 0

function draw_card(film){
    similarCards.innerHTML +=`
        <div class="movies_card">
            <img class="movies_card-img" src="http://185.72.144.247:7757${film.poster_URL}" alt="card-img">
            <h3 class="movies_card-title">${film.title}</h3>
            <div class="movies_card-wrapper">
                <p class="movies_card-data">${film.year}</p>
                <p class="movies_card-data">Рейтиг: ${film.rating}</p>
            </div>
        <a class="movies_card-link" href="homwork4,1.html?id=${film.id}">Перейти</a>
        </div>
    `
}

async function get_similar() {
  try {
    const res = await fetch('http://185.72.144.247:7757/films')

    if (!res.ok) {
      throw new Error("Ошибка! " + res.status)
    }

    const data = await res.json()

    const dataFiltered = data.filter(film => film.year == year)
    dataFiltered.forEach(film => {
        draw_card(film)
    });
  }
  catch (err) {
    console.error(err)
  }
}


function draw_film(film) {
  document.querySelector(".film_title").textContent = film.title;

  document.querySelector(".film_img").src = `http://185.72.144.247:7757${film.poster_URL}`;

  document.querySelector(".film_desc").textContent = film.desc;
    
  for (let i = 0; i < film.genres.length - 1; i++) {
  document.querySelector(".film_ganres").textContent += film.genres[i].name + " / ";
  }
  document.querySelector(".film_ganres").textContent += film.genres[film.genres.length - 1].name;

  document.querySelector(".film_data-number.year").textContent = film.year;
  year = film.year
  document.querySelector(".film_data-number.age").textContent = film.age_rating + "+";
  document.querySelector(".film_data-number.rating").textContent = film.rating;
  document.querySelector(".film_data-number.timing").textContent = film.duration + " мин";

  const stars = document.querySelectorAll(".film_rating svg")
const ratingFloor = Math.floor(film.rating)
const ratingPercent = Math.trunc((film.rating - ratingFloor) * 100) + 1

for (let i = 0; i < ratingFloor; i++){
  stars[i].style.fill = "#17B7C3"
}

const gradient = `
  <linearGradient id='starGradient'>
    <stop offset='${ratingPercent}%' stop-color='#17B7C3' />
    <stop offset='${ratingPercent}%' stop-color='transparent' />
  </linearGradient>
`

stars[ratingFloor].innerHTML += gradient
stars[ratingFloor].style.fill = "url('#starGradient')"


  for (let i = 0; i < film.actors.length; i++) {
  document.querySelector(".film_actors-list").innerHTML += 
    `<li class="film_actors-item">${film.actors[i].name} ${film.actors[i].surname}</li>`;
  }
  get_similar()
}


async function get_film(id){
  try{
    const res = await fetch(`http://185.72.144.247:7757/films/${id}`)

    if (!res.ok){
      throw new Error("Ошибка! " + res.status)
    }

    const data = await res.json()
    draw_film(data)
  }
  catch (err) {
    console.error(err)
  }
}

window.addEventListener('load', function() {
    const params = new URLSearchParams(window.location.search)
    const id = params.get("id")

    get_film(id)
  })
