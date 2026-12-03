import React from "react";

const ProductGrid = ({ children, style }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "25px",
        padding: "25px",
        width: "auto",
        ...style
      }}
    >
      {children}
    </div>
  );
};

export default ProductGrid;