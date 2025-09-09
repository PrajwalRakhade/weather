
import { useState } from 'react'
import Info from './Info'
import SearchBox from './searchbox'
export default function WeatherInfo(){

    let[weather,setweather]=useState({
city:"delhi",
feellike: 33.87,
humidity: 78,
temp: undefined,
tempmax: 28.83,
tempmin: 28.83,
weather: "overcast clouds"

    })
    let updateinfo=(res)=>{
        setweather(res);
    }
    return (
        <div style={{textAlign:'center'}}>
            <h1>information about the weather </h1>
            <SearchBox update={updateinfo}/>
            <br /> <br/>
            <Info info={weather}/>
        </div>
    )
}