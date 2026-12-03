import React, { useState, useContext } from "react";
import styles from "./ProductDetails.module.css";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import MinusIcon from "../../../UI/Icons/MinusIcon";
import PlusIcon from "../../../UI/Icons/PlusIcon";
import AuthContext from "../../../../context/Auth/AuthContext";
import { db } from "../../../../config/firebase";

import {
  doc,
  setDoc,
  increment
} from "firebase/firestore";

const ProductDetails = ({
  title,
  price,
  productId,
  onCart,
  quantity,
  removeProductFromCart,
  updateProductQuantity
}) => {
  const [productAddingToCart, setProductAddingToCart] =
    useState(false);

  const [productRemovingFromCart, setProductRemovingCart] =
    useState(false);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const addProductToCart = async () => {
    if (!user) {
      navigate("/signin");
      return;
    }

    setProductAddingToCart(true);

    try {
      const cartRef = doc(db, "usersCarts", user.uid);

      await setDoc(
        cartRef,
        {
          [productId]: increment(1)
        },
        { merge: true }
      );

      toast.success("Product Added Successfully");
    } catch (error) {
      toast.error("Failed to add product");
    } finally {
      setProductAddingToCart(false);
    }
  };

  const handleRemove = async () => {
    setProductRemovingCart(true);

    try {
      await removeProductFromCart(productId);
    } finally {
      setProductRemovingCart(false);
    }
  };

  const handleIncrease = () => {
    updateProductQuantity(productId, 1);
  };

  const handleDecrease = () => {
    updateProductQuantity(productId, -1);
  };

  return (
    <div className={styles.productDetails}>
      <div className={styles.productName}>
        <p>
          {title.length > 35
            ? title.slice(0, 35) + "..."
            : title}
        </p>
      </div>

      <div className={styles.productOptions}>
        <p>₹ {price}</p>

        {onCart && (
          <div className={styles.quantityContainer}>
            <MinusIcon handleRemove={handleDecrease} />

            <span>{quantity}</span>

            <PlusIcon handleAdd={handleIncrease} />
          </div>
        )}
      </div>

      {!onCart ? (
        <button
          className={styles.addBtn}
          title="Add to Cart"
          onClick={addProductToCart}
          disabled={productAddingToCart}
        >
          {productAddingToCart ? "Adding" : "Add To Cart"}
        </button>
      ) : (
        <button
          className={styles.removeBtn}
          title="Remove from Cart"
          onClick={handleRemove}
          disabled={productRemovingFromCart}
        >
          {productRemovingFromCart
            ? "Removing"
            : "Remove From Cart"}
        </button>
      )}
    </div>
  );
};

export default ProductDetails;