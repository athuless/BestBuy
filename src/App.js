import React, { useContext } from "react";
import "./App.css";

import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage/HomePage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import CartPage from "./pages/CartPage/CartPage";
import OrdersPage from "./pages/OrdersPage/OrdersPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";

import AuthContext from "./context/Auth/AuthContext";
import Loader from "./components/UI/Loader/Loader";

function App() {
  const { user, authLoading } = useContext(AuthContext);

  if (authLoading) {
    return <Loader />;
  }

  return (
    <div className="App">
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      <header>
        <Navbar />
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/signup" element={<RegisterPage />} />

        <Route path="/signin" element={<LoginPage />} />

        <Route
          path="/cart"
          element={
            user ? <CartPage /> : <Navigate to="/signin" />
          }
        />

        <Route
          path="/myorders"
          element={
            user ? <OrdersPage /> : <Navigate to="/signin" />
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;