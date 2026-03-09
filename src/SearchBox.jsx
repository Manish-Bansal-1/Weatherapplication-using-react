import "./SearchBox.css"
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

export default function SearchBox({newDetails}){
let[arr,setArr] = useState('')
let[error,setError] = useState(false)

let API_URL = "http://api.openweathermap.org/data/2.5/weather";
let API_KEY = "fb0e99a326d27e18f883701ec631aabe";

async function apiCall(){
    try{
        let response = await fetch(`${API_URL}?q=${arr}&appid=${API_KEY}&units=metric`)
    let jsonresponse = await response.json();
    console.log(jsonresponse);
    let result = {
        city : jsonresponse.name,
        pressure : jsonresponse.main.pressure,
        temp : jsonresponse.main.temp,
        humidity : jsonresponse.main.humidity,
        speed : jsonresponse.wind.speed,
        weather : jsonresponse.weather[0].description,
    }
    console.log(result);
    return result;
    }
    catch(err){
        throw err;
    }
}

    function onTextChange(event){
        setArr(event.target.value);
    }

    async function onSubmitHandle(event){
        try{
            event.preventDefault()
        console.log(arr)
        setArr('');
        let apiCallReult = await apiCall();
        newDetails(apiCallReult);
        }
        catch(err){
            setError(true);
        }
    }

    return(
        <div className="search">
            <form>
                <TextField id="City" label="City" variant="outlined" value={arr} onChange={onTextChange}/>
                <br /><br />
                <Button type='submit' variant="outlined" color="success" endIcon={<SendIcon />} onClick={onSubmitHandle}>Search</Button>
                <br /><br />
                {error && <p style={{color:"red"}}>No such city found</p>}
            </form>
        </div>
    )
}