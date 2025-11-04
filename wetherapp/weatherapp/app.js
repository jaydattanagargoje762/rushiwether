let input = document.querySelector("#input");
let search2 = document.querySelector("#search");
let output = document.querySelector("#output");

async function data(city_name) {
    const info = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=e49f205185e0486296d93517252409&q=${city_name}&aqi=no`
    );
    return await info.json();
}

search2.addEventListener("click", async () => {
    const value = input.value.trim();

    if (!value) {
        output.innerHTML = "❗ Please enter a city name.";
        return;
    }

    try {
        const result = await data(value);

        output.innerHTML = `
            <h2>🌍 Weather in ${result.location.name}, ${result.location.country}</h2>
            <p><strong>🌡️ Temperature:</strong> ${result.current.temp_c}°C</p>
            <p><strong>☁️ Condition:</strong> ${result.current.condition.text}</p>
            <p><strong>💧 Humidity:</strong> ${result.current.humidity}%</p>
            <p><strong>🌬️ Wind Speed:</strong> ${result.current.wind_kph} km/h</p>
            <img src="https:${result.current.condition.icon}" alt="weather icon">
        `;

        setBackground(result.current.condition.text.toLowerCase());

    } catch (error) {
        output.innerHTML = "⚠️ Could not fetch weather. Please check the city name.";
        console.error(error);
    }
});

function setBackground(weather) {
    const body = document.body;

    if (weather.includes("cloud")) {
        body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
    } else if (weather.includes("rain")) {
        body.style.background = "linear-gradient(135deg, #00c6ff, #0072ff)";
    } else if (weather.includes("clear") || weather.includes("sun")) {
        body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
    } else if (weather.includes("snow")) {
        body.style.background = "linear-gradient(135deg, #e0eafc, #cfdef3)";
    } else if (weather.includes("fog") || weather.includes("mist")) {
        body.style.background = "linear-gradient(135deg, #606c88, #3f4c6b)";
    } else {
        body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    }
}
