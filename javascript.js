
let btn=document.getElementById('icon');
btn.addEventListener('click',function(){
    let text=document.getElementById('text').value.trim()
    if(text===""){
        alert("enter the city")
    }
    else{
        weather(text)
        document.getElementById('text').value='';
    }

})

async function weather(text){
    try{
        let response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=edde82352fbb3161b4a05535f549e925&units=metric`)
        let data= await response.json()
        document.getElementById('cityname').innerHTML='Selected Location'+":"+data.name
        document.getElementById('wind').innerHTML=data.wind.speed+' '+'m/s'
        document.getElementById('temperature').innerHTML=data.main.temp+" "+"°C"
        document.getElementById('humidity').innerHTML=data.main.humidity+" "+"%"
    //    console.log("City:", data.name)
    // console.log("Temperature:", data.main.temp)
    // console.log("Weather:", data.weather[0].description)
    //    setTheme(data.main.temp)
        
    
    }
    catch(error){
        console.log('error')
    }
    
}
// let body=document.getElementsByTagName('body')
// function setTheme(temp){
//     if(temp < 25){
//         body.classList.add('night');
//         body.classList.remove('day');
//     } else {
//         body.classList.add('day');
//         body.classList.remove('night');
//     }
// }