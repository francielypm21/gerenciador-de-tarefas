// src/ListaDeTarefas.js
import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";
import Tarefa from "./Tarefa";

export default function ListaDeTarefas() {
  const { tasks, filter } = useContext(TaskContext);

  // Lógica de filtragem
  const filteredTasks = tasks.filter((task) => {
    if (filter === "COMPLETED") return task.completed;
    if (filter === "PENDING") return !task.completed;
    return true; // 'ALL' cai aqui
  });

  return (
    <ul style={{ padding: 0 }}>
      {filteredTasks.length === 0 ? (
        <p>Nenhuma tarefa encontrada.</p>
      ) : (
        filteredTasks.map((task) => <Tarefa key={task.id} task={task} />)
      )}
    </ul>
  );
}
