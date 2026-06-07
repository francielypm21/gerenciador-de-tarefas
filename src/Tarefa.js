// src/Tarefa.js
import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";

export default function Tarefa({ task }) {
  const { toggleTask } = useContext(TaskContext);

  return (
    <li style={{ marginBottom: "8px", listStyle: "none" }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        style={{ marginRight: "10px" }}
      />
      {/* Adiciona um risco no texto se a tarefa estiver concluída */}
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "black",
        }}
      >
        {task.text}
      </span>
    </li>
  );
}
