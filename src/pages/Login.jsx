import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) { 
      alert("Login failed! Please check your email and password."); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4">
      {/* Container with soft shadow and rounded corners */}
      <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-50 w-full max-w-md">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-100 mb-4">
            <BookOpen size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
          <p className="text-sm text-slate-400 font-medium mt-1">Please enter your details</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Email Address</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-300">
                <Mail size={18} />
              </span>
              <input 
                type="email" 
                placeholder="name@example.com" 
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium" 
                onChange={e => setEmail(e.target.value)} 
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Password</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-300">
                <Lock size={18} />
              </span>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium" 
                onChange={e => setPassword(e.target.value)} 
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all active:scale-[0.98] mt-2">
            Sign In
          </button>
        </form>

        {/* Signup Link */}
        <p className="mt-8 text-center text-sm text-slate-500 font-medium">
          New to BookTracker?{' '}
          <Link to="/signup" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
