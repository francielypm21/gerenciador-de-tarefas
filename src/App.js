// src/App.js
import React, { useState, useContext } from "react";
import { TaskProvider, TaskContext } from "./TaskContext";
import ListaDeTarefas from "./ListaDeTarefas";

function AppContent() {
  // Estado local para controlar o que o usuário digita no input
  const [taskText, setTaskText] = useState("");
  const { addTask, setFilter } = useContext(TaskContext);

  const handleAddTask = () => {
    if (taskText.trim() !== "") {
      addTask(taskText);
      setTaskText(""); // Limpa o input após adicionar
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>Gerenciador de Tarefas</h2>

      {/* Requisito 1 - Adicionando Tarefas */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Digite uma nova tarefa..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={handleAddTask} style={{ padding: "8px 16px" }}>
          Adicionar
        </button>
      </div>

      {/* Requisito 3 - Filtragem */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setFilter("ALL")}>Todas</button>
        <button onClick={() => setFilter("COMPLETED")}>Concluídas</button>
        <button onClick={() => setFilter("PENDING")}>Pendentes</button>
      </div>

      {/* Requisito 2 - Lista de Tarefas */}
      <ListaDeTarefas />
    </div>
  );
}

// O App precisa estar "envolvido" pelo TaskProvider para que o contexto funcione
export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
