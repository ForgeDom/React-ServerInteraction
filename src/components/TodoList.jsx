import React from "react";
import PropTypes from "prop-types";

function TodoList({ todos }) {
  return (
    <div style={{ border: "1px solid #eee", marginBottom: 8, padding: 8 }}>
      <h4>Список справ:</h4>
      {todos.length === 0 ? (
        <p>Немає справ</p>
      ) : (
        <ul>
          {todos.map((todo, i) => (
            <li key={i}>{todo}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

TodoList.propTypes = {
  todos: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default TodoList;
