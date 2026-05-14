import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import {Button, Container, Stack, Box, Grid} from "@mui/material";
import Favourites from "./FaveProducts";
import BannerImg from "./img/shop.webp";

function Home() {

  const [index, setIndex] = useState(0);

  function handleClickNext() {
    //index = index + 1;
    if (index < 3) setIndex(index + 1);
    else setIndex(0);
  }

  function handleClickPrev() {
    //index = index + 1;
    if (index > 0) setIndex(index - 1);
    else setIndex(3);
  }

  let data = Favourites[index];

    return (
    <Container sx={{ mt: 2 }}>
      <Typography color="primary" variant="h2" component="h1">
        Home
      </Typography>
      <Grid container>
        <Grid size={5} sx={{ p: 1 }}>
          <Box>
            <Typography color="black" variant="h4" component="h2">
              Our Bakery At Sweet Memory
            </Typography>
            <Typography color="black" variant="p" component="p" sx={{ mb: 3 }}>
            Welcome to Our Bakery
            At Sweet Memory, baking isnt just what we do — its who we are. As a proud local bakery, weve been serving our community with freshly baked breads, pastries, and sweet treats made from scratch every single day.
            From the smell of warm sourdough in the morning to the last batch of cookies in the afternoon, everything we create is crafted with care, tradition, and a touch of creativity.
            </Typography>
            <Button variant="contained" size="large" sx={{ p: 1 }} fullWidth>
              View Our About Us Page!
            </Button>
          </Box>
        </Grid>
        <Grid size={7}>
          <Box
            component="img"
            sx={{
              height: '75%',
              width: '100%',
              maxHeight: { xs: '75vh', md: '75vh' },
              maxWidth: { xs: '100vw', md: '100vw' },
            }}
            alt="The house from the offer."
            src={BannerImg}
          />
        </Grid>
      </Grid>
      


    <Container >

        <Grid container sx={{ display: 'flex', alignSelf: 'center'}}>

          <Grid size={4}>
            <Typography color="black" variant="h4" component="h2">🍞 What We Offer + Featured Products</Typography>

            <Typography color="black" variant="p" component="p">
            Whether you’re stopping by for your morning pastry or ordering a custom cake for a special celebration, we’ve got something for everyone:
              <Stack>
                <ul>
                  <li>Artisan breads & sourdough</li>
                  <li>Buttery croissants & pastries</li>
                  <li>Custom cakes for birthdays, weddings & events</li>
                  <li>Cookies, muffins & sweet treats</li>
                  <li>Seasonal specialties & holiday favorites</li>
                </ul>
              </Stack>
            </Typography>
          </Grid>
          <Grid container size={8} fullWidth sx={{ display: 'flex', alignSelf: 'right', alignContent:'flex-end', justifyContent:'flex-end'}} >
            
              <Grid size={2} sx={{ display: 'flex', flexDirection: 'column', alignSelf: 'center'}}>
                  <Button onClick={handleClickPrev} variant="contained" size="large" sx={{ p: 1 }} fullWidth><Typography variant="h5">Prev</Typography></Button>
              </Grid>
              <Grid size={6}>
                  <Box sx={{ display: 'flex', flexDirection: 'column',alignItems: 'center'}}>
                      <Typography color="black" variant="h4" component="h2">{data.name}</Typography>
                          <Box
                          component="img"
                          sx={{
                          height: '95%',
                          width: '95%',
                          maxHeight: { xs: '100vh', md: '100vh' },
                          maxWidth: { xs: '100vw', md: '100vw' },
                          }}
                          alt="cupcake_img"
                          src={data.img}
                      />
                  </Box>
                  <Box>
                      <Typography color="black" variant="body1" align="center">{data.description}</Typography>
                      <Typography color="black" variant="h5">{data.price}</Typography>
                  </Box>
              </Grid>
              <Grid size={2} sx={{ display: 'flex', flexDirection: 'column', alignSelf: 'center'}}>
                  <Button onClick={handleClickNext} variant="contained" size="large" sx={{ p: 1 }} fullWidth><Typography variant="h5">Next</Typography></Button>
              </Grid>
          </Grid>
        </Grid>


    </Container>



    </Container>
    );
}

export default Home;
