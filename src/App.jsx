import React, { useState } from 'react'
import User from './components/User'
import Assignment from './components/AssignmentItem'
import './App.css'

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  const add = () => {
    if (name && time) {
      setTasks([...tasks, { name, time }]);
      setName(""); 
      setTime("");
    }
  };

  const remove = (index) => setTasks(tasks.filter((_, i) => i !== index));

  return (
    <div className="container">
      <User name="Megha" />
      
      <div className="input-box">
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="What is the task?" 
        />
        <input 
          type="time" 
          value={time} 
          onChange={(e) => setTime(e.target.value)} 
        />
        <button onClick={add}>Add</button>
      </div>

      <div className="list">
        {tasks.map((t, i) => (
          <Assignment
            key={i} 
            name={t.name} 
            time={t.time} 
            onDel={() => remove(i)} 
          />
        ))}
      </div>
    </div>
  )
}

export default App
