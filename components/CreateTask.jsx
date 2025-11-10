import addTask from "@/app/actions/addTask";
const CreateTask = () => {
  return (
    <section className="min-h-screen flex items-center justify-center   p-4">
      <form
        action={addTask}
        className="bg-white shadow-lg rounded-md p-6 sm:p-8 w-full max-w-3xl border border-gray-200"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-6">
          Create New Task
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <div className="md:col-span-2 flex flex-col">
            <label
              htmlFor="title"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter task title"
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="priority"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="status"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Done</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col">
            <label
              htmlFor="description"
              className="text-sm font-medium text-gray-700 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Describe the task..."
              className="border border-gray-300 rounded-xl px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div className="flex items-center md:items-start">
            <input
              id="completed"
              name="completed"
              type="checkbox"
              className="w-5 h-5 accent-blue-500 rounded-sm"
            />
            <label
              htmlFor="completed"
              className="ml-3 text-sm font-medium text-gray-700"
            >
              Completed
            </label>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
          <button
            type="reset"
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition"
          >
            Reset
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Create Task
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreateTask;
