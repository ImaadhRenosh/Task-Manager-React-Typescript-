import React from "react";
import "./TaskStarts.css"

function TaskStats(){
    return <>
        <div className="task-stats">
            <div className="stat">
                <span className="stat-label">Total</span>
                <span className="stat-value" id="totalTasks">0</span>
            </div>
            <div className="stat">
                <span className="stat-label">Active</span>
                <span className="stat-value" id="activeTasks">0</span>
            </div>
            <div className="stat">
                <span className="stat-label">Completed</span>
                <span className="stat-value" id="completedTasks">0</span>
            </div>
        </div>
    </>
}

export default TaskStats