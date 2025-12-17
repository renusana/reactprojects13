// Day 14 miniprojects (1-4)

import React from "react";
import LoginForm from "./components/LoginForm.jsx";
import TodoList from "./components/TodoList.jsx";
import ContactForm from "./components/ContactForm.jsx";
import SubscriptionForm from "./components/SubscriptionForm.jsx";

function App() {
  return (
    <div style={{ marginLeft: "800px" }}>
      <h2>Project 1</h2>
      <LoginForm />
      <h2>Project 2</h2>
      <TodoList />
      <h2>Project 3</h2>
      <ContactForm />
      <h2>Project 4</h2>
      <SubscriptionForm />
    </div>
  );
}

export default App;