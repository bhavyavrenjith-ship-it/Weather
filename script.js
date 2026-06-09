const apiKey = "a94e731e0062385cceeaec14ec88b440"; 

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
getWeather();
}
});

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent = `${data.main.temp}°C`;
        document.getElementById("description").textContent =
            data.weather[0].description.toUpperCase();
        document.getElementById("humidity").textContent =
            `Humidity: ${data.main.humidity}%`;

        const iconCode = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
     `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        document.getElementById("weatherBox").classList.remove("hidden");
        document.getElementById("errorMsg").textContent = "";

    } catch (error) {
        showError(error.message);
    }
}

function showError(message) {
      document.getElementById("weatherBox").classList.add("hidden");
    document.getElementById("errorMsg").textContent = message;
}