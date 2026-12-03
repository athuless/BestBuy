import React from "react";
import ProductContainer from "../ProductContainer/ProductContainer";
import ProductDetails from "../ProductContainer/ProductDetails/ProductDetails";
import ProductImage from "../ProductContainer/ProductImage/ProductImage";

const ProductCard = ({
  product,
  onCart,
  removeProductFromCart,
  updateProductQuantity
}) => {
  const { title, price, image, id, quantity } = product;

  return (
    <ProductContainer>
      <ProductImage image={image} />

      <ProductDetails
        title={title}
        price={price}
        productId={id}
        onCart={onCart}
        quantity={quantity}
        removeProductFromCart={removeProductFromCart}
        updateProductQuantity={updateProductQuantity}
      />
    </ProductContainer>
  );
};

export default ProductCard;