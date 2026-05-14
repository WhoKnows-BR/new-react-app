import React from "react";
import Typography from "@mui/material/Typography";
import {Button, Container, Stack} from "@mui/material";

function About() {
  return <Container sx={{ mt: 2 }}>
    <Typography color="primary" variant="h2" component="h1">
      About Us
    </Typography>
    
    <Typography color="black" variant="h4" component="h2">Welcome to Our Bakery</Typography>
    
    <Typography color="black" variant="p" component="p">
    Welcome to Our Bakery
    At Sweet Memory, baking isnt just what we do — its who we are. As a proud local bakery, weve been serving our community with freshly baked breads, pastries, and sweet treats made from scratch every single day.
    From the smell of warm sourdough in the morning to the last batch of cookies in the afternoon, everything we create is crafted with care, tradition, and a touch of creativity.
    </Typography>

    <Typography color="black" variant="h4" component="h2">🍞 What We Offer</Typography>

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

    <Button variant="text">
      Text
    </Button>
  
    <Button variant="outlined" color="secondary">
      Contained
    </Button>
  </Container>;
}

export default About;
