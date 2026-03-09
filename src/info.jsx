import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./info.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function Info({ info }){

    // let INIT_IMG = "https://images.unsplash.com/photo-1761839257661-c2392c65ea72?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let COLD_IMG = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let HOT_IMG = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let RAIN_IMG = "https://images.unsplash.com/photo-1636414795389-2cd7bb362560?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJhaW55JTIwV0VBVEhFUnxlbnwwfHwwfHx8MA%3D%3D";

    return(
        <div className='infoBox'>
          <Card sx={{ maxWidth: 800, width: '25%' }}>

      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80 ? RAIN_IMG : info.temp>30 ? HOT_IMG : COLD_IMG}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}&nbsp;{info.humidity>80 ? <ThunderstormIcon /> : info.temp>30 ? <SunnyIcon /> : <AcUnitIcon />}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <div>
            <p>temp     : {info.temp}&deg;C </p>
            <p>pressure : {info.pressure}  </p>
            <p>humidity : {info.humidity}  </p>            
            <p>speed    : {info.speed} </p>
            <p>weather  : {info.weather}</p>
          </div>
        </Typography>
      </CardContent>
    </Card>
        </div>
    )
}