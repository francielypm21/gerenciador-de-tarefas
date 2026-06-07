// src/TaskContext.js
import React, { createContext, useState } from "react";

// Cria o contexto
export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // Estado para a lista de tarefas
  const [tasks, setTasks] = useState([]);
  // Estado para o filtro atual (ALL, COMPLETED, PENDING)
  const [filter, setFilter] = useState("ALL");

  // Adiciona uma nova tarefa de forma imutável
  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  // Altera o status da tarefa (concluída/pendente) de forma imutável
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <TaskContext.Provider
      value={{ tasks, filter, setFilter, addTask, toggleTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};
