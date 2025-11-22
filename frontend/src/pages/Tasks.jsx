import React, { useState, useEffect } from 'react';
import { tasks } from '../services/api';
import { Plus, Trash2, Edit2, CheckCircle, Circle } from 'lucide-react';

const Tasks = () => {
    const [taskList, setTaskList] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [category, setCategory] = useState('personal');

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const { data } = await tasks.getAll();
        setTaskList(data);
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        await tasks.create({ title: newTask, category });
        setNewTask('');
        loadTasks();
    };

    const handleDelete = async (id) => {
        await tasks.delete(id);
        loadTasks();
    };

    const toggleStatus = async (task) => {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        await tasks.update(task.id, { status: newStatus });
        loadTasks();
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-white mb-6">Tasks</h2>

            {/* Add Task Form */}
            <form onSubmit={handleAddTask} className="bg-gray-800 p-4 rounded-lg mb-6 flex gap-4">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-gray-700 text-white p-2 rounded border border-gray-600 focus:outline-none"
                >
                    <option value="personal">Personal</option>
                    <option value="work">Work</option>
                    <option value="study">Study</option>
                    <option value="health">Health</option>
                </select>
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded flex items-center gap-2"
                >
                    <Plus size={20} /> Add
                </button>
            </form>

            {/* Task List */}
            <div className="space-y-3">
                {taskList.map((task) => (
                    <div
                        key={task.id}
                        className={`bg-gray-800 p-4 rounded-lg flex items-center justify-between border border-gray-700 ${task.status === 'completed' ? 'opacity-50' : ''
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <button onClick={() => toggleStatus(task)} className="text-gray-400 hover:text-blue-500">
                                {task.status === 'completed' ? <CheckCircle className="text-green-500" /> : <Circle />}
                            </button>
                            <div>
                                <p className={`text-lg ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-white'}`}>
                                    {task.title}
                                </p>
                                <span className="text-xs text-gray-400 uppercase tracking-wider bg-gray-700 px-2 py-1 rounded">
                                    {task.category}
                                </span>
                            </div>
                        </div>
                        <button onClick={() => handleDelete(task.id)} className="text-red-400 hover:text-red-500">
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
                {taskList.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No tasks yet. Add one above!</p>
                )}
            </div>
        </div>
    );
};

export default Tasks;
