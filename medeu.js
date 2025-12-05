document.getElementById('description').innerHTML = `
Медеу — знаменитый высокогорный спортивный комплекс, расположенный на высоте 1691 метр 
над уровнем моря. Ледовый каток Медеу известен во всём мире благодаря рекордам в скоростном 
катании на коньках. Уникальный климат долины Медеу, чистый воздух и горные пейзажи делают 
это место идеальным для активного отдыха зимой и летом.
`;
const placeId = "medeu";


let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
const favBtn = document.getElementById("fav-btn");

if (favorites.includes(placeId)) {
    favBtn.classList.add("active");
}


favBtn.onclick = () => {
    let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    if (favorites.includes(placeId)) {
        favorites = favorites.filter(id => id !== placeId);
        favBtn.classList.remove("active");
    } else {
        favorites.push(placeId);
        favBtn.classList.add("active");
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
};
fetchWeather();

async function fetchWeather() {
    const apiKey = "f8fdad1f6bc7d2d45a2ea9e791d1a54d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Medeu&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById('weather').textContent = `Температура: ${Math.round(data.main.temp)}°C`;
}
