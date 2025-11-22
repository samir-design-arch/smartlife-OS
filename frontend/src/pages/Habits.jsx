import React, { useState, useEffect } from 'react';
import { habits } from '../services/api';
import { Plus, Trash2, Flame, Check } from 'lucide-react';

const Habits = () => {
    const [habitList, setHabitList] = useState([]);
    const [newHabit, setNewHabit] = useState('');

    useEffect(() => {
        loadHabits();
    }, []);

    const loadHabits = async () => {
        const { data } = await habits.getAll();
        setHabitList(data);
    };

    const handleAddHabit = async (e) => {
        e.preventDefault();
        if (!newHabit.trim()) return;
        await habits.create({ name: newHabit });
        setNewHabit('');
        loadHabits();
    };

    const handleDelete = async (id) => {
        await habits.delete(id);
        loadHabits();
    };

    const handleComplete = async (id) => {
        await habits.complete(id);
        loadHabits();
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-white mb-6">Habit Tracker</h2>

            {/* Add Habit Form */}
            <form onSubmit={handleAddHabit} className="bg-gray-800 p-4 rounded-lg mb-6 flex gap-4">
                <input
                    type="text"
                    value={newHabit}
                    onChange={(e) => setNewHabit(e.target.value)}
                    placeholder="Add a new habit..."
                    className="flex-1 bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-green-500 focus:outline-none"
                />
                <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white p-2 rounded flex items-center gap-2"
                >
                    <Plus size={20} /> Add
                </button>
            </form>

            {/* Habit List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {habitList.map((habit) => (
                    <div key={habit.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-bold text-white">{habit.name}</h3>
                            <div className="flex items-center gap-2 mt-2 text-orange-400">
                                <Flame size={18} />
                                <span className="font-mono font-bold">{habit.streak} Day Streak</span>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleComplete(habit.id)}
                                className="bg-gray-700 hover:bg-green-600 text-white p-3 rounded-full transition-colors"
                                title="Mark as done today"
                            >
                                <Check size={20} />
                            </button>
                            <button
                                onClick={() => handleDelete(habit.id)}
                                className="text-gray-500 hover:text-red-500 p-2"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Habits;
