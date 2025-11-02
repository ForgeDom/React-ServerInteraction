import React from "react";

import UserCard from "./components/UserCard";
import TodoList from "./components/TodoList";
import ListOrSingle from "./components/ListOrSingle";
import AtLeastOne from "./components/AtLeastOne";
import Product from "./components/Product";
import AdvancedProduct from "./components/AdvancedProduct";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>PropTypes демо</h2>

      <UserCard user={{ name: "Іван", age: 25, email: "ivan@example.com" }} />
      <UserCard user={{ name: "Марія", age: "30", email: "maria@example.com" }} />

      <TodoList todos={["Купити хліб", "Помити посуд"]} />
      <TodoList todos={[]} />
      <TodoList todos={[123, "Помити посуд"]} />

      <ListOrSingle data={["a", "b", "c"]} />
      <ListOrSingle data={{ value: "одне значення" }} />

      <AtLeastOne items={["item1"]} />
      <AtLeastOne items={[]} />

      <Product product={{ title: "Молоко", price: 50 }} />
      <Product product={{ title: "Молоко", price: -10 }} /> 
      <Product product={{ title: "Молоко", price: "50" }} />

      <AdvancedProduct product={{ title: "Кава", price: 120, category: "food" }} />
      <AdvancedProduct product={{ title: "Ноутбук", price: 23000, category: "cars" }} />
    </div>
  );
}

export default App;
