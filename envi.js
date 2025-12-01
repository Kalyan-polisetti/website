async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const apiKey = 'cb8d25073a3ed8140cd658fb0b57f96e'; // Your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.cod === 200) {
      const result = `
        <strong>City:</strong> ${data.name}<br>
        <strong>Temperature:</strong> ${data.main.temp} °C<br>
        <strong>Weather:</strong> ${data.weather[0].description}
      `;
      document.getElementById('weatherResult').innerHTML = result;
    } else {
      document.getElementById('weatherResult').innerText = "City not found!";
    }
  } catch (error) {
    document.getElementById('weatherResult').innerText = "Error fetching data!";
  }
}
