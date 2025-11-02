import React from "react";
import PropTypes from "prop-types";

function AtLeastOne({ items }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
      <h4>AtLeastOne</h4>
      <ul>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

AtLeastOne.propTypes = {
  items: (props, propName, componentName) => {
    const value = props[propName];
    if (!Array.isArray(value)) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}': expected array.`
      );
    }
    if (value.length === 0) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}': array must not be empty.`
      );
    }
    return null;
  },
};

export default AtLeastOne;
