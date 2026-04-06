import React from "react";
import "./TasksContainer.css"

function TasksContainer(){
    return <>
        <div className="tasks-container">
            <ul id="taskList" className="task-list"></ul>
            <div id="emptyState" className="empty-state">
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="40" stroke="#e0e0e0" strokeWidth="2"/>
                    <path d="M35 50L45 60L65 40" stroke="#e0e0e0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>No tasks yet. Add one to get started!</p>
            </div>
        </div>
    </>
}

export default TasksContainer