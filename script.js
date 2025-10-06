async function getCityData() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) return alert("Please enter a city!");

  const weatherKey = "f53ce1b59c24cebee7f1b5407ab0a604"; 

  try {
    // Fetch weather data
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherKey}&units=metric`
    );
    const weatherData = await weatherRes.json();

    if (weatherData.cod !== 200) throw new Error("City not found");

    // Fetch country info
    const countryCode = weatherData.sys.country;
    const countryRes = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    const countryData = await countryRes.json();

    const resultDiv = document.getElementById("result");
    const { temp } = weatherData.main;
    const { name } = weatherData;
    const { description } = weatherData.weather[0];
    const flag = countryData[0].flags.png;
    const population = countryData[0].population.toLocaleString();

    resultDiv.innerHTML = `
      <h2>${name} (${countryCode})</h2>
      <img src="${flag}" width="100" />
      <p><b>Temperature:</b> ${temp} °C</p>
      <p><b>Weather:</b> ${description}</p>
      <p><b>Population:</b> ${population}</p>
    `;
  } catch (err) {
    alert("City not found. Try again!");
  }
}
