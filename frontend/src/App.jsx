import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';

// Placeholder pages
const Tasks = () => <h2 className="text-2xl font-bold text-white">Tasks Management</h2>;
const Habits = () => <h2 className="text-2xl font-bold text-white">Habit Tracker</h2>;
const Planner = () => <h2 className="text-2xl font-bold text-white">Daily Planner</h2>;
const Chat = () => <h2 className="text-2xl font-bold text-white">AI Assistant</h2>;

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) return <div className="text-white text-center mt-20">Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    return <Layout>{children}</Layout>;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
                    <Route path="/habits" element={<ProtectedRoute><Habits /></ProtectedRoute>} />
                    <Route path="/planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
                    <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
