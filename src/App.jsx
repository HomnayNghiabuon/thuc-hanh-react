import { useState } from 'react'
import './App.css'

function App() {
  const taskList = [
    { id: 1, title: "Học React", done: false },
    { id: 2, title: "Làm bài tập", done: true },
    { id: 3, title: "Học JS", done: false },
  ];

  const [tasks, setTasks] = useState(taskList);
  const [title, setTitle] = useState('');
  
  const addTask = () => {
    if (!title.trim()) return;
    setTasks((prev) => [...prev, { id: prev.length + 1, title, done: false }]);
    setTitle('');
  }

  return (
    <>
      <div>
        <h1>Quản lý công việc</h1>

        <div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Tên công việc' />
          <button type='button' onClick={addTask}>Thêm task</button>
        </div>

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
