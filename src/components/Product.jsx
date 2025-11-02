import React from "react";
import PropTypes from "prop-types";

function Product({ product }) {
  return (
    <div style={{ border: "1px solid #999", padding: 8, marginBottom: 8 }}>
      <strong>{product.title}</strong> — {product.price} грн
    </div>
  );
}

Product.propTypes = {
  product: PropTypes.shape({
    title: PropTypes.string.isRequired,
    price: (props, propName, componentName) => {
      const value = props[propName];
      if (typeof value !== "number") {
        return new Error(
          `Invalid prop '${propName}' supplied to '${componentName}': expected number.`
        );
      }
      if (value <= 0) {
        return new Error(
          `Invalid prop '${propName}' supplied to '${componentName}': price must be > 0.`
        );
      }
      return null;
    },
  }).isRequired,
};

export default Product;
