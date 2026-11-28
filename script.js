function send(){
var latitude = document.getElementById("latitude").value;
var longitude = document.getElementById("longitude").value;
var r = new XMLHttpRequest();

r.onreadystatechange = function(){
 if(r.readyState == 4){
   var data = JSON.parse(r.responseText);
   var w = data.current_weather;

   document.getElementById("temperature").innerHTML="temperature:"+w.temperature+"F";
   document.getElementById("weathercode").innerHTML="weathercode:"+w.weathercode+"wmo";
   document.getElementById("windspeed").innerHTML="windspeed:"+w.windspeed+"km/h";

 }

}
   document.getElementById("y").style.backgroundColor="red";
   document.getElementById("y").style.color="black";
r.open("GET","https://api.open-meteo.com/v1/forecast?latitude="+latitude+"&longitude="+longitude+"&current_weather=true",true);
r.send();

}