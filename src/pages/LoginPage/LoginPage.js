import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthContext from "../../context/Auth/AuthContext";
import styles from "./LoginPage.module.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!email.trim() || password.length < 6) {
      toast.error("Please enter valid data!");
      return;
    }

    setLoading(true);

    try {
      await login(email, password);
      toast.success("Login Successful");
      navigate("/");
    } catch (error) {
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <form
        className={styles.form}
        onSubmit={onSubmitHandler}
        noValidate
      >
        <h2 className={styles.loginTitle}>Sign In</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className={styles.loginInput}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          className={styles.loginInput}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className={styles.loginBtn}
          disabled={loading}
        >
          {loading ? "..." : "Sign In"}
        </button>

        <NavLink
          to="/signup"
          style={{
            textDecoration: "none",
            color: "#224957"
          }}
        >
          <p style={{ fontWeight: "600", margin: 0 }}>
            Or SignUp instead
          </p>
        </NavLink>
      </form>
    </div>
  );
};

export default LoginPage;