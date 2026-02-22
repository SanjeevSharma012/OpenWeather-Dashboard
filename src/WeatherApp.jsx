import { useState } from "react";
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';


export default function WeatherApp() {
    const [weatherInfo, setWatherInfo] = useState({
        city: "Delhi",
        feelsLike
            :
            23.1,
        humidity
            :
            28,
        temp
            :
            23.92,
        temp_max
            :
            23.92,
        temp_min
            :
            23.92,
        weather
            :
            "clear sky"
    })

    let updateInfo = (info) => {
        setWatherInfo(info);
    }
    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Weather App By Sigma</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}