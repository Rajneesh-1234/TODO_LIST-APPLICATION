import { useState } from "react";

export default function Task({ task, deleteTask, toggleTask, editTask }) {
  const [isEdit, setIsEdit] = useState(false);
  const [newText, setNewText] = useState(task.name);

  const handleUpdate = () => {
    editTask(task.id, newText);
    setIsEdit(false);
  };

  return (
    <div className={`task ${task.done ? "done" : ""}`}>
      {isEdit ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <span onClick={() => toggleTask(task.id)}>{task.name}</span>
          <div>
            <button onClick={() => setIsEdit(true)}>Edit</button>
            <button onClick={() => deleteTask(task.id)}>X</button>
          </div>
        </>
      )}
    </div>
  );
}
