import React, { useState, useEffect } from 'react';
import { planner } from '../services/api';
import { Calendar, RefreshCw, Clock } from 'lucide-react';

const Planner = () => {
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        loadTodayPlan();
    }, []);

    const loadTodayPlan = async () => {
        try {
            const { data } = await planner.getToday();
            setPlan(data);
        } catch (err) {
            // No plan yet
        }
    };

    const handleGenerate = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await planner.generate();
            setPlan(data);
        } catch (err) {
            setError('Failed to generate plan. Ensure AI service is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-white">Daily Planner</h2>
                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-bold transition-colors disabled:opacity-50"
                >
                    {loading ? <RefreshCw className="animate-spin" /> : <Calendar />}
                    {plan ? 'Regenerate Plan' : 'Generate Plan'}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/20 border border-red-500 text-red-200 p-4 rounded-lg mb-6">
                    {error}
                </div>
            )}

            {!plan && !loading && (
                <div className="text-center py-20 bg-gray-800 rounded-xl border border-gray-700">
                    <Calendar size={48} className="mx-auto text-gray-600 mb-4" />
                    <p className="text-gray-400 text-lg">No plan generated for today yet.</p>
                    <p className="text-gray-500">Click the button above to let AI organize your day.</p>
                </div>
            )}

            {plan && plan.schedule_json && (
                <div className="space-y-4">
                    {plan.schedule_json.map((item, index) => (
                        <div key={index} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex gap-6 relative overflow-hidden group hover:border-purple-500 transition-colors">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500"></div>

                            <div className="flex flex-col items-center justify-center min-w-[100px] border-r border-gray-700 pr-6">
                                <span className="text-xl font-bold text-white">{item.start}</span>
                                <span className="text-sm text-gray-500">to</span>
                                <span className="text-lg font-semibold text-gray-400">{item.end}</span>
                            </div>

                            <div className="flex-1 flex items-center">
                                <h3 className="text-xl font-medium text-gray-200">{item.task}</h3>
                            </div>

                            <div className="flex items-center text-gray-600">
                                <Clock size={20} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Planner;
