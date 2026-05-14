import React from "react";
import ProductCard from "./ProductListProp";
import blue from "./img/products/blue.jpg"
import chocChip from "./img/products/chocchip.jpg";
import chocco from "./img/products/chocco.jpg";


function GoodProducts() {
  return (
    <div className="products">
      <ProductCard
        productName="Blue Cupcake"
        images={blue}
        desc="A delicious muffin!"
        price="£2.50"
      />
      <ProductCard
        productName="Choc Chip Cupcake"
        images={chocChip}
        desc="A delicious muffin!"
        price="£3.50"
      />
      <ProductCard
        productName="Chocolate Cupcake"
        images={chocco}
        desc="A delicious muffin!"
        price="£4.50"
      />
    </div>
  );
}

export default GoodProducts;
