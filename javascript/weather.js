let city = "Sydney";
let apiKey = "106ab2330b4oc53fa4bc7a5te5e624aa";

let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;

function displayTemperature(response) {
  console.log(response.data.temperature.current);
}

axios.get(apiUrl).then(displayTemperature);
