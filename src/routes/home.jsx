import { Button, Container, Grid, Typography } from "@mui/material";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import jeep from '../assets/svgs/jeep.svg';
import time from '../assets/svgs/time.svg';
import solution from '../assets/svgs/solution.svg';
import './css/home.css';
import { tabTitle } from "../functions";

function Home() {

  tabTitle('SkyClub')

  return (
    <>
    <main id="main-content" role="main">
      <section aria-label="Hero section" className="worldmap-bg" style={{padding: '5%'}}>
        <Container maxWidth="sm" sx={{textAlign: 'center', mt: '5%'}}>

            <Typography component="h1" variant="h3" sx={{display: {xs:'none', md:'block'}}}>Flying in India made</Typography>
            <Typography component="h1" sx={{display: {xs:'block', md:'none'}, fontSize: '2.1rem'}}>Flying in India made</Typography>

            <Typography component="h2" variant="h3" sx={{color: 'var(--indigo)', display: {xs:'none', md:'block'}}}>Cheaper. Faster. Reliable.</Typography>
            <Typography component="h2" sx={{color: 'var(--indigo)', display: {xs:'block', md:'none'}, fontSize: '2.1rem'}}>Cheaper. Faster. Reliable.</Typography>

            <Typography variant="h5" sx={{fontWeight:'none', mt:4, display: {xs:'none', md:'block'}}}>SkyClub is an open source project aimed at improving the Aviation Experience of India.</Typography>
            <Typography  sx={{fontWeight:'none', mt:2, display: {xs:'block', md:'none'}}}>SkyClub is an open source project aimed at improving the Aviation Experience of India.</Typography>

            <div style={{marginTop:'8%'}}>
              <Button onClick={() => {window.location.href="/flights"}} className="indigo-btn" aria-label="Search for flight deals" sx={{px: '5%'}}>Search Flights</Button>
              <Button onClick={() => {window.location.href="https://github.com/sharanyeah"}} className="gray-btn" aria-label="Visit GitHub repository" sx={{ml:2, px: '7%'}}>Github &nbsp; <ArrowForwardIosIcon aria-hidden="true" sx={{fontSize: '0.8rem'}} /></Button>
            </div>

        </Container>
      </section>

      <Container maxWidth='lg' sx={{mt:8}}>

        <section aria-label="Features">
        <Grid container>
          <Grid item md={6} xs={12} sx={{textAlign:'left'}}>
            <Typography component="h3" variant="h4" className="fw-900" sx={{display:{xs:'none', md:'block'}}}><span aria-hidden="true" style={{fontSize:'3rem'}} className="indigo">#</span> Search Cheap Flight Tickets</Typography>
            <Typography component="h3" variant="h5" className="fw-900" sx={{display:{xs:'block', md:'none'}}}><span aria-hidden="true" style={{fontSize:'2.4rem'}} className="indigo">#</span> Search Cheap Flight Tickets</Typography>
            <Typography>
            Find affordable flight tickets easily. Compare prices from various airlines for the best value.
            </Typography>
          </Grid>
          <Grid item md={6} xs={12}><img src={jeep} alt="Illustration of family travelling on jeep representing affordable travel" width="100%" /></Grid>
        </Grid>

        <Grid container sx={{mt:10}}>
          <Grid item md={6} xs={12} sx={{display:{xs:'none', md:'block'}}}><img src={time} alt="Illustration showing time management and urgent flight booking" width="100%" /></Grid>
          <Grid item md={6} xs={12} sx={{textAlign:'left'}}>
            <Typography component="h3" variant="h4" className="fw-900" sx={{display:{xs:'none', md:'block'}}}><span aria-hidden="true" style={{fontSize:'3rem'}} className="indigo">#</span> Last-Minute Deals</Typography>
            <Typography component="h3" variant="h5" className="fw-900" sx={{display:{xs:'block', md:'none'}}}><span aria-hidden="true" style={{fontSize:'2.4rem'}} className="indigo">#</span> Last-Minute Deals</Typography>
            <Typography>
            Need a flight urgently? Find the best last-minute flight options to get you where you need to be, quickly and affordably.
            </Typography>
          </Grid>
          <Grid item md={6} xs={12} sx={{display:{xs:'block', md:'none'}, mt:5}}><img src={time} alt="Illustration showing time management and urgent flight booking" width="100%" /></Grid>
        </Grid>

        <Grid container sx={{mt:10}}>
          <Grid item md={6} xs={12} sx={{textAlign:'left'}}>
            <Typography component="h3" variant="h4" className="fw-900" sx={{display:{xs:'none', md:'block'}}}><span aria-hidden="true" style={{fontSize:'3rem'}} className="indigo">#</span> Open-Source Project</Typography>
            <Typography component="h3" variant="h5" className="fw-900" sx={{display:{xs:'block', md:'none'}}}><span aria-hidden="true" style={{fontSize:'2.4rem'}} className="indigo">#</span> Open-Source Project</Typography>
            <Typography>
            SkyClub fosters developer collaboration to continuously improve the platform.
            </Typography>
            <Typography component="h4" variant="h5" className='fw-700' sx={{mt:4, textAlign: 'center'}}>Join the Developer Community</Typography>
            <Typography sx={{mt:1, textAlign: 'center'}}>Contribute to the SkyClub Github Repository.</Typography>
            <div style={{textAlign:'center'}}>
              <Button className="indigo-btn" onClick={() => {window.location.href="https://github.com/sharanyeah"}} aria-label="Join the developer community on GitHub" sx={{mt:2, px:4}}>Join Community</Button>
            </div>
          </Grid>
          <Grid item md={6} xs={12} sx={{mt:5}}><img src={solution} alt="Illustration of people collaborating on open source development" width="100%" /></Grid>
        </Grid>
        </section>

      </Container>

      <section aria-label="Call to action">
        <Container maxWidth="sm" sx={{mt:10, textAlign:'center'}}>
          <Typography component="h2" variant="h3" className='fw-900'>Ready to Join the Club?</Typography>
          <Button onClick={() => {window.location.href="/flights"}} className="indigo-btn" size="large" aria-label="Start searching for flight deals" sx={{mt:5, px:4, mb:5}}>Search Flight Deals</Button>
        </Container>
      </section>
    </main>
    </>
  )
}

export default Home;