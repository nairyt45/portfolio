async function getWeather(){

let city =
document.getElementById("city").value.trim()



if(city===""){

document.getElementById("result").innerHTML =
"Enter city name"

return

}



let apiKey =
"b05564233103f039ab5efcf53a13facb"



let url =
"https://api.openweathermap.org/data/2.5/weather?q="
+ city +
"&units=metric&appid="
+ apiKey



try{

let response =
await fetch(url)

let data =
await response.json()



if(data.cod !== 200){

document.getElementById("result").innerHTML =
"City not found"

return

}



document.getElementById("result").innerHTML =

"<h3>" + data.name + "</h3>" +

"Temperature: " +
data.main.temp +
"°C <br>" +

"Weather: " +
data.weather[0].main

}

catch{

document.getElementById("result").innerHTML =
"Error loading weather"

}

}