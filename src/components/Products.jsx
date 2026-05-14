import React from "react";
import BadProducts from "./BadProducts";
import GoodProducts from "./GoodProducts";
import {Button, Container, Stack, Box, Grid} from "@mui/material";



function Products() {
  return (
    <div className="productDiv">
      <h1> This is the Product page</h1>
      <p></p>
    <Grid container spacing={2}>
      <Grid size={5}>
        <h1 className="productHeader">Our Best Products</h1>
        <BadProducts />
    </Grid>

      <Grid size={5}>
        <h1 className="productHeader">Other Products</h1>
        <GoodProducts />
      </Grid>
    </Grid>

    </div>
  );
}

export default Products;
