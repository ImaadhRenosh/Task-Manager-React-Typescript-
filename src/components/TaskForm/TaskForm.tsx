import React from "react";
import "./TaskForm.css"

function TaskForm(){
    let handleTaskInput =()=>{
        console.log("Working")
    }
    return<>
         <div className="task-input-section">
            <input
                type="text"
                id="taskInput"
                placeholder="What needs to be done?"
            />
            <button onClick={handleTaskInput} id="addTaskBtn" className="btn-primary">Add Task</button>
        </div>
    </>
}

export default TaskForm