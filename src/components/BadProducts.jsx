import React from "react";
import ProductCard from "./ProductListProp";
import fudge from "./img/products/fudge.jpg";
import lemon from "./img/products/lemoncup.jpg"
import mint from "./img/products/mintcup.jpg"


function BadProducts() {
  return (
    <div className="products">
      <ProductCard
        productName="Fudge Cupcake"
        images={fudge}
        desc="A delicious muffin!"
        price="£3.00"
      />
      <ProductCard
        productName="Lemon Cupcake"
        images={lemon}
        desc="A delicious muffin!"
        price="£1.50"
      />
      <ProductCard
        productName="Mint Cupcake"
        images={mint}
        desc="A delicious muffin!"
        price="£2.75"
      />
    </div>
  );
}

export default BadProducts;