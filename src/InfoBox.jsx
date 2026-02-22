import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';



export default function InfoBox({info}) {

    const Inital_Url = "https://images.unsplash.com/photo-1572687413625-cb2c4d9c4d32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
  const Hot_Url = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const Cold_Url = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const Rainy_Url = "https://plus.unsplash.com/premium_photo-1674684222755-98a35d94cdfa?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
  return (
    <div className="InfoBox">
      <div className='cardContainer'>
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? Rainy_Url : info.temp > 30 ? Hot_Url : info.temp < 15 ? Cold_Url : Inital_Url}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} - {info.temp}°C
          {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 30 ? <SunnyIcon /> : info.temp < 15 ? <AcUnitIcon /> : null}
        </Typography>
        <Typography variant="body2"  color ='text.secondary' component={"span"}>
         <div>Temperature = {info.temp}°C</div>
         <div>Feels Like = {info.feelsLike}°C</div>
         <div>Humidity = {info.humidity}%</div>
         <div>Min Temp = {info.temp_min}°C</div>
         <div>Max Temp = {info.temp_max}°C</div>
        </Typography>
      </CardContent>
    
    </Card>
    </div>
     
    </div>
  );
}