import Task from "./Task";

export default function TaskList({ tasks, deleteTask, toggleTask, editTask }) {
  return tasks.map((task) => (
    <Task
      key={task.id}
      task={task}
      deleteTask={deleteTask}
      toggleTask={toggleTask}
      editTask={editTask}
    />
  ));
}
