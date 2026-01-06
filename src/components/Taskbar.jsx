

import React from 'react';

const Taskbar = ({ inProgress, resolved, handleComplete, handleRemove }) => {
  return (
    <div className="space-y-8">

     
      <section>
        <h3 className="text-xl font-bold  text-gray-700">
          Task Status
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          Select a ticket to add to Task Status
        </p>

        <div className="space-y-3">
          {inProgress.map((task) => (
            <div
              key={task.id}
              className="bg-gray-50 p-4 rounded-xl border flex justify-between items-center"
            >
              <p className="font-semibold text-sm text-gray-600">
                {task.title}
              </p>

              <button
                onClick={() => handleComplete(task)}
                className="bg-green-500 text-white text-xs px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Complete
              </button>
            </div>
          ))}

          {inProgress.length === 0 && (
            <p className="text-gray-300 italic text-sm">
              No active tasks...
            </p>
          )}
        </div>
      </section>

   
      <section>
        <h3 className="text-xl font-bold mb-4 text-gray-700">
          Resolved Task
        </h3>

        <div className="space-y-3">
          {resolved.map((task) => (
            <div
              key={task.id}
              className="bg-green-50 p-4 rounded-xl border flex justify-between items-center"
            >
              <p className="line-through text-green-700 text-sm">
                {task.title}
              </p>

              <button
                onClick={() => handleRemove(task)}
                className="bg-red-500 text-white text-xs px-3 py-1 rounded-lg hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          ))}

          {resolved.length === 0 && (
            <p className="text-gray-300 italic text-sm">
              No resolved tasks yet.
            </p>
          )}
        </div>
      </section>

    </div>
  );
};

export default Taskbar;
