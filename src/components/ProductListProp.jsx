import React from "react";
import {Button, Container, Stack, Box, Grid, Typography} from "@mui/material";

//create component Heading
function productList(props) {
  return (
<Container sx={{background:'#dddd', m:1, p:4, gap:1, display: 'flex', flexDirection:'column'}}>
    <Typography color="black" variant="h4" component="h2">{props.productName}</Typography>
    <Box sx={{ display: 'flex',alignItems: 'center', maxHeight: { xs: '20vh', md: '20vh' }, maxWidth: { xs: '20vw', md: '20vw' }, m:5, }}>
        
            <Box
            component="img"
            sx={{
            height: '95%',
            width: '95%',
            maxHeight: { xs: '100vh', md: '100vh' },
            maxWidth: { xs: '100vw', md: '100vw' },
            }}
            alt="cupcake_img"
            src={props.images}
        />
    </Box>
                    <Box>
        <Typography color="black" variant="body1" align="center">{props.desc}</Typography>
        <Typography color="black" variant="h5">{props.price}</Typography>
        <Button variant="contained" size="large" sx={{ mt: 3 }}>Add to Cart</Button>
    </Box>
</Container>
  );
}




export default productList;
