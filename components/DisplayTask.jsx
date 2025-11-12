// 'use client';
// import { useState } from "react";
import connectDB from "../config/database";
import Task from "../models/Task";
import EditTaskForm from "./EditTaskFrom";
import DeleteTaskButton from "./DeleteTaskButton";



async function DisplayTask  ( ) {
  await connectDB();
    const tasks = await Task.find().lean();

      const priorityClass = (p) =>
        p?.toLowerCase() === "high"
          ? "bg-red-100 text-red-800"
          : p?.toLowerCase() === "medium"
          ? "bg-yellow-100 text-yellow-800"
          : p?.toLowerCase() === "low"
          ? "bg-green-100 text-green-800"
          : "bg-gray-100 text-gray-800";
 

    return (
      <section className="px-4 py-5">
        {!tasks || tasks.length === 0 ? (
          <p>No tasks available — please add a task.</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-linear-to-r from-blue-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Completed
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200">
                  {tasks.map((task, idx) => {
                    const title = task.title ?? task.tittle ?? "Untitled";
                    const id = task._id?.toString() ?? idx;
                    return (
                      <tr
                        key={id}
                        className="hover:bg-blue-50/60 transition-colors even:bg-gray-50"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {title}
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                          {task.description ?? "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {task.status ?? "Pending"}
                        </td>

                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${priorityClass(
                              task.priority
                            )}`}
                          >
                            {task.priority ?? "Normal"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          {task.completed ? (
                            <span className="inline-flex items-center px-2 py-0.5 bg-green-50 text-green-700 rounded-md text-xs font-medium">
                              Yes
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 bg-gray-50 text-gray-600 rounded-md text-xs font-medium">
                              No
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-sm flex gap-2">
                          {/* EditTaskForm is a client component that shows an edit button and inline form */}
                          <EditTaskForm task={task} />

                          {/* Delete button */}
                          <DeleteTaskButton id={id} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    );
};
 
export default DisplayTask;