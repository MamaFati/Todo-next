import connectDB from "../../config/database";
import Task from "../../models/Task";

export default async function TaskPage() {
  try {
    await connectDB();
    const tasks = await Task.find().lean();

    return (
      <section className="px-4 py-5">
        {!tasks || tasks.length === 0 ? (
          <p>No tasks available — please add a task.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Title</th>
                  <th className="py-2">Description</th>
                  <th className="py-2">Priority</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Completed</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => {
                  const title = task.title ?? task.tittle ?? "Untitled";
                  return (
                    <tr key={task._id} className="border-b">
                      <td className="py-2">{title}</td>
                      <td className="py-2">{task.description ?? "-"}</td>
                      <td className="py-2">{task.priority ?? "Normal"}</td>
                      <td className="py-2">{task.status ?? "Pending"}</td>
                      <td className="py-2">{task.completed ? "Yes" : "No"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    );
  } catch (err) {
    console.error("Error loading tasks:", err);
    return (
      <section className="px-4 py-5">
        <p>Failed to load tasks.</p>
      </section>
    );
  }
}
