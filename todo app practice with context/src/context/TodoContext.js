import React, { createContext, useContext } from "react";

export const TodoContext = React.createContext({
  todos: [
    {
      id: 1,
      todo: "Hello World",
      isCompleted: false,
    },
  ],
  addTodo: (todo) => {},
  updateTodo: (todo, id) => {},
  deleteTodo: (id) => {},
  toggleComplete: (id) => {},
});

export const useTodo = () => {
  return useContext(TodoContext);
};

export const TodoContextProvider = TodoContext.Provider;
