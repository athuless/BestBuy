import React, { useEffect, useContext, useState } from "react";
import Loader from "../../components/UI/Loader/Loader";
import ProductList from "../../components/Product/ProductList/ProductList";
import AuthContext from "../../context/Auth/AuthContext";
import styles from "./CartPage.module.css";

import { db } from "../../config/firebase";
import {
  doc,
  collection,
  onSnapshot,
  updateDoc,
  deleteField,
  runTransaction
} from "firebase/firestore";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import data from "../../utils/data";

const CartPage = () => {
  const { user } = useContext(AuthContext);
  const [cartProducts, setCartProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const cartRef = doc(db, "usersCarts", user.uid);

    const unsubscribe = onSnapshot(
      cartRef,
      (snapshot) => {
        const cart = snapshot.data() || {};

        const products = data
          .filter((product) => cart[product.id] > 0)
          .map((product) => ({
            ...product,
            quantity: cart[product.id]
          }));

        setCartProducts(products);
        setLoading(false);
      },
      () => {
        toast.error("Failed to fetch cart");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  const removeProductFromCart = async (id) => {
    try {
      await updateDoc(
        doc(db, "usersCarts", user.uid),
        {
          [id]: deleteField()
        }
      );

      toast.success("Product Removed Successfully");
    } catch (error) {
      toast.error("Failed to remove product");
    }
  };

  const updateProductQuantity = async (id, change) => {
    try {
      const cartRef = doc(db, "usersCarts", user.uid);

      await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(cartRef);
        const cart = snapshot.data() || {};

        if (!cart[id]) {
          return;
        }

        const newQuantity = cart[id] + change;

        if (newQuantity <= 0) {
          transaction.update(cartRef, {
            [id]: deleteField()
          });
        } else {
          transaction.update(cartRef, {
            [id]: newQuantity
          });
        }
      });
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  const totalPrice = cartProducts.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  const purchaseProducts = async () => {
    if (cartProducts.length === 0 || purchasing) {
      return;
    }

    setPurchasing(true);

    try {
      const cartRef = doc(db, "usersCarts", user.uid);

      const orderRef = doc(
        collection(db, "usersOrders", user.uid, "orders")
      );

      await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(cartRef);
        const cart = snapshot.data() || {};

        const products = data
          .filter((product) => cart[product.id] > 0)
          .map((product) => ({
            ...product,
            quantity: cart[product.id]
          }));

        if (products.length === 0) {
          throw new Error("Cart is Empty!");
        }

        transaction.set(orderRef, {
          products,
          date: new Date().toISOString(),
          totalPrice: products.reduce(
            (total, p) => total + p.price * p.quantity,
            0
          )
        });

        transaction.set(cartRef, {});
      });

      toast.success("Order Placed Successfully");
      navigate("/myorders");
    } catch (error) {
      toast.error("Failed to purchase products");
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={styles.cartPageContainer}>
      {cartProducts.length > 0 ? (
        <>
          <aside className={styles.totalPrice}>
            <p>Total Price: ₹ {totalPrice}</p>

            <button
              className={styles.purchaseBtn}
              onClick={purchaseProducts}
              disabled={purchasing}
            >
              {purchasing ? "Purchasing..." : "Purchase"}
            </button>
          </aside>

          <ProductList
            products={cartProducts}
            onCart={true}
            removeProductFromCart={removeProductFromCart}
            updateProductQuantity={updateProductQuantity}
            style={{ marginLeft: "15rem" }}
          />
        </>
      ) : (
        <h1>Cart is Empty!</h1>
      )}
    </div>
  );
};

export default CartPage;