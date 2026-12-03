import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductGrid from "../ProductGrid/ProductGrid";


const ProductList = ({
  products,
  style,
  onCart,
  removeProductFromCart,
  updateProductQuantity
}) => {
  return (
    <ProductGrid style={style}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onCart={onCart}
          removeProductFromCart={removeProductFromCart}
          updateProductQuantity={updateProductQuantity}
        />
      ))}
    </ProductGrid>
  );
};

export default ProductList;