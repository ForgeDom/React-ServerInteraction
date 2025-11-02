import React from "react";
import PropTypes from "prop-types";

function UserCard({ user }) {
  return (
    <div style={{ border: "1px solid #ddd", marginBottom: 8, padding: 8 }}>
      <h3>{user.name}</h3>
      <p>Вік: {user.age}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

UserCard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserCard;
