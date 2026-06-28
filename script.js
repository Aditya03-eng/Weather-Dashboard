const apiKey = "2ec3f2078d26b02c5f17595a6faac6a3";
async function getWeather(){
    const city = document.getElementById("city").value;
    if(city==""){
        alert("Enter city name");
        return;
    }
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        document.getElementById("cityName").innerHTML=data.name;
        document.getElementById("temp").innerHTML=
        "Temperature : "+data.main.temp+" °C";
        document.getElementById("humidity").innerHTML=
        "Humidity : "+data.main.humidity+" %";
        document.getElementById("wind").innerHTML=
        "Wind Speed : "+data.wind.speed+" m/s";
        document.getElementById("description").innerHTML=
        data.weather[0].description;
        document.getElementById("icon").src=
        "https://openweathermap.org/img/wn/"+data.weather[0].icon+"@2x.png";
    }
    catch(error){
        alert(error.message);
    }
}