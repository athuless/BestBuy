import React, { useEffect, useState } from "react";
import styles from "./HomePage.module.css";

import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import ProductList from "../../components/Product/ProductList/ProductList";
import Loader from "../../components/UI/Loader/Loader";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import { toast } from "react-toastify";

import data from "../../utils/data";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState(75000);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(
          collection(db, "products")
        );

        if (snapshot.empty) {
          setProducts(data);
        } else {
          const productData = snapshot.docs.map((doc) =>
            doc.data()
          );

          setProducts(productData);
        }
      } catch (error) {
        setProducts(data);
        toast.error("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice = product.price <= priceRange;

    const matchesCategory =
      categories.length === 0 ||
      categories.includes(product.category);

    return matchesSearch && matchesPrice && matchesCategory;
  });

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={styles.homePageContainer}>
      <FilterSidebar
        categories={categories}
        setCategories={setCategories}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />

      <form
        className={styles.form}
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="search"
          placeholder="Search By Name"
          className={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <ProductList
        products={filteredProducts}
        style={{ marginLeft: "15rem" }}
      />
    </div>
  );
}

export default HomePage;