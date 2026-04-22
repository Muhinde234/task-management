import React, { useState } from "react";
import Task from "../components/task";
import Greeting from"../components/Greeting";



export const Home = () => {
  const [showInput, setShowInput] = useState(false); 
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]); 
  const addTask = () => {
    if (task.trim() !== "") {
      setTaskList([...taskList, task]); 
      setTask("");
      setShowInput(false); 
    } else {
      alert("Please enter a task!"); 
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-100 p-8 rounded-lg shadow-lg w-full max-w-md">    
      <img src="./src/images/icon.png" alt="" />
        <div className="flex">
         <Greeting/>
        
        </div>
        
        <div>
          {taskList.map((task, idx) => (
            <Task title={task} key={idx} />
          ))}
        </div>

        {showInput && (
          <div className="mt-4">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter your task"
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none "
            />

            
            <button
              onClick={addTask}
              className="w-full bg-blue-300 text-white py-2 px-4 rounded-md mt-2 hover:bg-blue-500 transition-colors"
            >
              Add Task
            </button>
          </div>
        )}

       
        <div className="mt-5 ml-80">
          <button
            onClick={() => {
              setShowInput(!showInput);
              setTask(""); 
            }}
            className="bg-blue-300 text-black text-3xl py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;