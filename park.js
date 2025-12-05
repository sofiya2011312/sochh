document.getElementById('description').innerHTML = `
Парк Первого Президента — один из крупнейших и самых ухоженных парков Алматы. 
Он был открыт в 2010 году и расположен у подножия Заилийского Алатау. Парк известен 
своими живописными аллеями, цветочными композициями, фонтанами, а также прекрасным 
видом на горы. Это популярное место для прогулок, фотосессий и семейного отдыха.
`;
const placeId = "park";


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