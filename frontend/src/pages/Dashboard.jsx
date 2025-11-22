import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { planner, tasks, habits } from '../services/api';
import { CheckCircle, Activity, Calendar } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [todayPlan, setTodayPlan] = useState(null);
    const [pendingTasks, setPendingTasks] = useState([]);
    const [activeHabits, setActiveHabits] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const tasksRes = await tasks.getAll();
                setPendingTasks(tasksRes.data.filter(t => t.status === 'pending'));

                const habitsRes = await habits.getAll();
                setActiveHabits(habitsRes.data);

                try {
                    const planRes = await planner.getToday();
                    setTodayPlan(planRes.data);
                } catch (e) {
                    // No plan for today
                }
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-6">
            <header>
                <h2 className="text-3xl font-bold text-white">Good Morning, {user?.full_name?.split(' ')[0]}</h2>
                <p className="text-gray-400">Here is your overview for today.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats Cards */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-200">Pending Tasks</h3>
                        <CheckCircle className="text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{pendingTasks.length}</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-200">Active Habits</h3>
                        <Activity className="text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{activeHabits.length}</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-200">Daily Plan</h3>
                        <Calendar className="text-purple-500" />
                    </div>
                    <p className="text-xl font-bold text-white">
                        {todayPlan ? "Generated" : "Not Generated"}
                    </p>
                </div>
            </div>

            {/* Recent Activity / Quick Actions could go here */}
        </div>
    );
};

export default Dashboard;
