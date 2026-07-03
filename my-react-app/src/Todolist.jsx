import React, { useState } from 'react';

function Todolist() {
  const [tasks, settasks] = useState(["eat breakfast", "take the shower"]);
  const [newtasks, setnewtasks] = useState("");

  function addTask() {
    if (newtasks.trim() !== "") {
      settasks(t => [...t, newtasks]);
      setnewtasks("");
    }
  }

  function delettask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    settasks(updatedTasks);
  }

  function movetaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] =
        [updatedTasks[index - 1], updatedTasks[index]];
      settasks(updatedTasks);
    }
  }

  function movetaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] =
        [updatedTasks[index + 1], updatedTasks[index]];
      settasks(updatedTasks);
    }
  }

  return (
    <div className="to-do-list">
      <h1>TO-DO-LIST</h1>

      <div>
        <input
          type="text"
          value={newtasks}
          onChange={(e) => setnewtasks(e.target.value)}
          placeholder="Enter your task..."
        />

        <button className="add-button" onClick={addTask}>ADD</button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>

            <button className="delete-button" onClick={() => delettask(index)}>
              Delete
            </button>

            <button className="move-button" onClick={() => movetaskUp(index)}>
              Move Up
            </button>

            <button className="move-button" onClick={() => movetaskDown(index)}>
              Move Down
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Todolist;