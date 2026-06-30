const apiKey = "dd50563faa55f1f2cf93c0381821844b";

function weatherEmoji(weather){

    if(weather.includes("Cloud"))
        return "☁️";

    if(weather.includes("Rain"))
        return "🌧️";

    if(weather.includes("Thunder"))
        return "⛈️";

    if(weather.includes("Snow"))
        return "❄️";

    if(weather.includes("Clear"))
        return "☀️";

    if(weather.includes("Mist"))
        return "🌫️";

    return "🌤️";
}

async function getWeather(){

    const city =
        document.getElementById("city").value;

    if(city===""){
        alert("Enter a city name");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
            await fetch(url);

        const data =
            await response.json();

        if(data.cod=="404"){
            alert("City not found");
            return;
        }

        document.getElementById(
            "weather-card"
        ).style.display="block";

        document.getElementById(
            "icon"
        ).innerHTML=
            weatherEmoji(
                data.weather[0].main
            );

        document.getElementById(
            "city-name"
        ).innerHTML=
            `${data.name},
            ${data.sys.country}`;

        document.getElementById(
            "temp"
        ).innerHTML=
            `${Math.round(data.main.temp)}°C`;

        document.getElementById(
            "condition"
        ).innerHTML=
            data.weather[0].description;

        document.getElementById(
            "feels"
        ).innerHTML=
            `Feels ${Math.round(
                data.main.feels_like
            )}°C`;

        document.getElementById(
            "humidity"
        ).innerHTML=
            `${data.main.humidity}%`;

        document.getElementById(
            "wind"
        ).innerHTML=
            `${data.wind.speed} m/s`;

        document.getElementById(
            "pressure"
        ).innerHTML=
            `${data.main.pressure} hPa`;

    }

    catch(error){
        alert("Something went wrong!");
        console.log(error);
    }
}