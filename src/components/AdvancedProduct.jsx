import React from "react";
import PropTypes from "prop-types";

const ALLOWED_CATEGORIES = ["food", "clothes", "electronics"];

function AdvancedProduct({ product }) {
  return (
    <div style={{ border: "1px solid #444", padding: 8, marginBottom: 8 }}>
      <p>
        {product.title} — {product.price} грн ({product.category})
      </p>
    </div>
  );
}

AdvancedProduct.propTypes = {
  product: (props, propName, componentName) => {
    const value = props[propName];

    if (typeof value !== "object" || value == null) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}': expected object.`
      );
    }

    if (typeof value.title !== "string" || value.title.trim() === "") {
      return new Error(
        `Invalid prop '${propName}.title' supplied to '${componentName}': non-empty string required.`
      );
    }

    if (typeof value.price !== "number" || value.price <= 0) {
      return new Error(
        `Invalid prop '${propName}.price' supplied to '${componentName}': positive number required.`
      );
    }

    if (!ALLOWED_CATEGORIES.includes(value.category)) {
      return new Error(
        `Invalid prop '${propName}.category' supplied to '${componentName}': must be one of ${ALLOWED_CATEGORIES.join(
          ", "
        )}.`
      );
    }

    return null;
  },
};

export default AdvancedProduct;
