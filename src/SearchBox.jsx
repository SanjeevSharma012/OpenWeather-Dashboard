import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';


export default function SearchBox({updateInfo}) {
let [city, setCity] = useState('');
let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "3cdd74457b215997e8222227fb2462d6";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            city: city ,
            temp: jsonResponse.main.temp,
            temp_min: jsonResponse.main.temp_min,
            temp_max: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        }
        console.log(result);
        return result ;
        } catch (err) {
            throw err;
        }
      
    }


        let handleChange = (e) => {
            setCity(e.target.value);
        }

        let handleSubmit = async(e) => {
            try{
                 e.preventDefault();
            console.log(city);
           let info = await getWeatherInfo();
            updateInfo(info);
            }catch(er){
                setError(true);
            }
           
        }

        return (
            <div className='SearchBox'>
             
                <form onSubmit={handleSubmit}>
                    <TextField
                        id="city"
                        label="City Name"
                        variant="outlined"
                        required
                        value={city}
                        onChange={handleChange}
                    />
                    <br /><br />
                    <Button variant="contained" type='submit'>
                        Search
                    </Button>
                    {error && <p style={{color:'red'}}>City Not Found</p>}
                </form>
            </div>
        );
    }
