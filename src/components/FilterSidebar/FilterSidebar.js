import React from "react";
import styles from "./FilterSidebar.module.css";

const FilterSidebar = ({
  categories,
  setCategories,
  setPriceRange,
  priceRange
}) => {
  const handleCategory = (category) => {
    setCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }

      return [...prev, category];
    });
  };

  return (
    <aside className={styles.filterContainer}>
      <h2>Filter</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="price">
          Price: {priceRange}
        </label>

        <input
          type="range"
          id="price"
          name="price"
          min="0"
          max="100000"
          step="10"
          value={priceRange}
          className={styles.priceRange}
          onChange={(e) =>
            setPriceRange(Number(e.target.value))
          }
        />

        <h2>Category</h2>

        <div className={styles.categoryContainer}>
          <div className={styles.inputContainer}>
            <input
              type="checkbox"
              id="mensFashion"
              name="mensFashion"
              checked={categories.includes("men's clothing")}
              onChange={() => handleCategory("men's clothing")}
            />

            <label htmlFor="mensFashion">
              Men's Clothing
            </label>
          </div>

          <div className={styles.inputContainer}>
            <input
              type="checkbox"
              id="womensFashion"
              name="womensFashion"
              checked={categories.includes("women's clothing")}
              onChange={() => handleCategory("women's clothing")}
            />

            <label htmlFor="womensFashion">
              Women's Clothing
            </label>
          </div>

          <div className={styles.inputContainer}>
            <input
              type="checkbox"
              id="jewelery"
              name="jewelery"
              checked={categories.includes("jewelery")}
              onChange={() => handleCategory("jewelery")}
            />

            <label htmlFor="jewelery">Jewelery</label>
          </div>

          <div className={styles.inputContainer}>
            <input
              type="checkbox"
              id="electronics"
              name="electronics"
              checked={categories.includes("electronics")}
              onChange={() => handleCategory("electronics")}
            />

            <label htmlFor="electronics">
              Electronics
            </label>
          </div>
        </div>
      </form>
    </aside>
  );
};

export default FilterSidebar;