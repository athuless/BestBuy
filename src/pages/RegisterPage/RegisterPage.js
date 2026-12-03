import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthContext from "../../context/Auth/AuthContext";
import styles from "./RegisterPage.module.css";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      password.length < 6
    ) {
      toast.error("Please enter valid data!");
      return;
    }

    setLoading(true);

    try {
      await signup(name, email, password);
      toast.success("Registration Successful");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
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
        <h2 className={styles.loginTitle}>Sign Up</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          className={styles.loginInput}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          {loading ? "..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;