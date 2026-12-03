import React from "react";
import styles from "./OrderTable.module.css";
import { convertDate } from "../../utils/utils";

const OrderTable = ({ order }) => {
  const totalPrice = order.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {order[0]?.date && (
        <h2>
          Ordered On:- {convertDate(order[0].date)}
        </h2>
      )}

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>

        <tbody>
          {order.map((product) => (
            <tr key={product.id}>
              <td>{product.title.slice(0, 25)}...</td>
              <td>₹ {product.price}</td>
              <td>{product.quantity}</td>
              <td>₹ {product.price * product.quantity}</td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td colSpan="3">Total Price</td>
            <td>₹ {totalPrice}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default OrderTable;