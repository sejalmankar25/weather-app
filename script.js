const apiKey = "8f8d7a2f2822bcd7934b80ea703136af"; // Replace with your OpenWeatherMap API key

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const errorMsg = document.getElementById("error");

searchBtn.addEventListener("click",()=>{
    const city = cityInput.value.trim();
    if(city===""){
        errorMsg.textContent="Please enter a city name.";
        return;
    }
    fetchWeather(city);
});

locationBtn.addEventListener("click",()=>{
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition((position)=>{
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchWeatherByLocation(lat, lon);
        }, ()=>{
            errorMsg.textContent="Location access denied.";
        });
    } else {
        errorMsg.textContent="Geolocation not supported.";
    }
});

function fetchWeather(city){
    errorMsg.textContent="";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res=>res.json())
    .then(data=>{
        if(data.cod === 200){
            displayWeather(data);
        } else {
            errorMsg.textContent="City not found.";
        }
    })
    .catch(()=>{errorMsg.textContent="Error fetching data."});
}

function fetchWeatherByLocation(lat, lon){
    errorMsg.textContent="";
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
    .then(res=>res.json())
    .then(data=>{
        if(data.cod === 200){
            displayWeather(data);
        } else {
            errorMsg.textContent="Location weather not found.";
        }
    })
    .catch(()=>{errorMsg.textContent="Error fetching data."});
}

function displayWeather(data){
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    description.textContent = `Weather: ${data.weather[0].description}`;
    temp.textContent = `Temperature: ${data.main.temp} °C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    wind.textContent = `Wind Speed: ${data.wind.speed} m/s`;
}