import React, { useState, useEffect, useContext } from "react";
import styles from "./OrdersPage.module.css";

import AuthContext from "../../context/Auth/AuthContext";
import OrderTable from "../../components/OrderTable/OrderTable";
import Loader from "../../components/UI/Loader/Loader";

import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { toast } from "react-toastify";

const OrdersPage = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const snapshot = await getDocs(
          collection(db, "usersOrders", user.uid, "orders")
        );

        const orderData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        orderData.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        setOrders(orderData);
      } catch (error) {
        toast.error("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return <Loader />;
  }

  if (orders.length === 0) {
    return (
      <h1 style={{ textAlign: "center" }}>
        No orders Found
      </h1>
    );
  }

  return (
    <div className={styles.ordersContainer}>
      <h1>Your Orders</h1>

      {orders.map((order) => (
        <OrderTable
          key={order.id}
          order={order.products.map((product) => ({
            ...product,
            date: order.date
          }))}
        />
      ))}
    </div>
  );
};

export default OrdersPage;