import { useState } from "react"
import SearchBox from "./SearchBox.jsx"
import Info from "./info.jsx"

export default function WeatherApp(){
    let [weatherInfo,setweatherInfo] = useState({
        city     : "Enter city name",
        pressure : "Status pending",
        humidity : 0,
        speed    : 0,
        temp     : 0,
        weather  : "Status pending"
    })

    let newDetails = (result) =>{
        setweatherInfo(result);
    }

    return (
        <div style={{textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center"}}>
            <h2 style={{color : "black"}}>Weather app by Manish</h2>
            <SearchBox newDetails={newDetails}></SearchBox>
            <Info info={weatherInfo}></Info>
        </div>
    )
}