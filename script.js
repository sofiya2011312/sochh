
async function loadPlaces() {
    const response = await fetch('data.json');
    const places = await response.json();

    const container = document.getElementById('cards-container');

    places.forEach(async place => {
        const card = document.createElement('div');
        card.className = 'card';

        const temp = await fetchWeather(place.weatherLocation);

        let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        let isFav = favorites.includes(place.id);

        card.innerHTML = `
            <span class="favorite-btn ${isFav ? "active" : ""}" data-id="${place.id}">★</span>
            <img src="${place.image}" alt="${place.name}">
            <h3>${place.name}</h3>
            <div class="temperature">Температура: ${temp}°C</div>
        `;

      
        const favBtn = card.querySelector(".favorite-btn");
        favBtn.onclick = (event) => {
            event.stopPropagation();

            let favs = JSON.parse(localStorage.getItem("favorites") || "[]");

            if (favs.includes(place.id)) {
                favs = favs.filter(id => id !== place.id);
                favBtn.classList.remove("active");
            } else {
                favs.push(place.id);
                favBtn.classList.add("active");
            }

            localStorage.setItem("favorites", JSON.stringify(favs));
        };

      
        card.onclick = () => window.location.href = `${place.id}.html`;

        container.appendChild(card);
    });
}

async function fetchWeather(city) {
    const apiKey = "f8fdad1f6bc7d2d45a2ea9e791d1a54d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        return Math.round(data.main.temp);
    } catch {
        return "—";
    }
}

loadPlaces();
