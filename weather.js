const searchInput = document.querySelector('.search-box input');
const searchBtn = document.querySelector('.search-box button');

const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.humidity-value');
const wind = document.querySelector('.wind-value');
const weatherImg = document.querySelector('.weather-icon');


async function getWeather(city) {

    const apiKey = "a013a11634bc05014d16a206901b8392";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data); // Debugging line

        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        if (data.cod === 401) {
            alert("Invalid API key");
            return;
        }

        temperature.textContent = Math.round(data.main.temp) + "°C";
        description.textContent = data.weather[0].description;
        humidity.textContent = data.main.humidity + "%";
        wind.textContent = data.wind.speed + " km/h";

        const icon = data.weather[0].icon;
        weatherImg.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch (error) {
        console.log("Error:", error);
        alert("Something went wrong");
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const city = searchInput.value.trim();
        if (city !== "") {
            getWeather(city);
        }
    }
});
