import React from "react";
import PropTypes from "prop-types";

function ListOrSingle({ data }) {
  if (Array.isArray(data)) {
    return (
      <ul>
        {data.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p>{data.value}</p>;
}

ListOrSingle.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.shape({
      value: PropTypes.string.isRequired,
    }),
  ]).isRequired,
};

export default ListOrSingle;
