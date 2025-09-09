import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';
export default function SearchBox({update}){
    let[city,setcity]=useState("");

    let URL="https://api.openweathermap.org/data/2.5/weather" //what is ypur 
    const API_KEY="1369d1624ca28e2fc9429bc9440e6ed2"
     
    let getWeatherinfo=async()=>{
        let resp=await fetch(`${URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let respjson=await resp.json();
        console.log(respjson);
        let result={
            city:city,
            temp:respjson.temp,
            tempmin:respjson.main.temp_min,
            tempmax:respjson.main.temp_max,
            humidity:respjson.main.humidity,
            feellike:respjson.main.feels_like,
            weather:respjson.weather[0].description,
       
        };
        console.log(result);
        return result;
    }

    let handleChange=(e)=>{
 
        setcity(e.target.value);
        console.log(e.target.value);
    }

    let handleSubmit=async(e)=>{
          e.preventDefault(); 
          console.log(city);
          setcity("");
          let info=await getWeatherinfo();
          update(info);

    }

    return (
        <div className='seachbox'>
            
            <form action="" onSubmit={handleSubmit}>
                 <TextField id="city" label="city name" variant="outlined" required value={city}
                 onChange={handleChange}/>
                 <br /> <br />
                  <Button variant="contained" type='submit'  >
        Send
      </Button>

            </form>
        </div>
    )
}