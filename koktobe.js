document.getElementById('description').innerHTML = `
Кок-Тобе — одна из главных достопримечательностей Алматы, расположенная на вершине 
одноименной горы. Здесь находится знаменитая телебашня, смотровая площадка с видом на 
весь город, парк развлечений, мини-зоопарк, рестораны, сувенирные лавки и колесо обозрения. 
Добраться на Кок-Тобе можно по канатной дороге или по живописной серпантинной дороге.
`;


const placeId = "koktobe";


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
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Almaty&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById('weather').textContent = `Температура: ${Math.round(data.main.temp)}°C`;
}