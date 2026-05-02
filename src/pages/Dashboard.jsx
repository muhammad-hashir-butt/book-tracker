import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { useAuth } from '../context/AuthContext'; 
import { collection, addDoc, query, onSnapshot, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Trash2, Plus, BookOpen, LayoutDashboard, Library } from 'lucide-react';

import ReadingLog from '../components/ReadingLog';     
import ReadingChart from '../components/ReadingChart'; 

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [books, setBooks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [newBook, setNewBook] = useState({ title: '', author: '', pages: '', status: 'Reading' });

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, `users/${user.uid}/books`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setBooks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, `users/${user.uid}/logs`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const logData = snapshot.docs.map(doc => ({
        bookId: doc.data().bookId,
        date: doc.data().date?.toDate().toLocaleDateString('en-US', { weekday: 'short' }) || 'Pending',
        pages: doc.data().pagesRead || 0
      }));
      setLogs(logData);
    });
    return () => unsubscribe();
  }, [user]);

  const addBook = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, `users/${user.uid}/books`), {
        ...newBook,
        pages: Number(newBook.pages),
        createdAt: serverTimestamp()
      });
      setNewBook({ title: '', author: '', pages: '', status: 'Reading' });
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const deleteBook = async (id) => {
    if(window.confirm("Kiya aap waqai yeh kitab delete karna chahte hain?")) {
      await deleteDoc(doc(db, `users/${user.uid}/books`, id));
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] pb-10">
      {/* Attractive Header - Fully Responsive */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-100">
              <BookOpen size={22} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              BookTracker
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              {user?.email}
            </span>
            <button onClick={logout} className="bg-rose-50 text-rose-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-rose-100 transition-all active:scale-95 border border-rose-100">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        {/* Main Grid: Mobile par 1 column, Desktop par layout balanced */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Section: Add Book Form */}
          <div className="lg:col-span-4 h-fit lg:sticky lg:top-24">
            <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-slate-700">
                <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg"><Plus size={18}/></div>
                Add New Collection
              </h2>
              <form onSubmit={addBook} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Title</label>
                  <input type="text" placeholder="e.g. Peer-e-Kamil" className="w-full p-3.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Author</label>
                  <input type="text" placeholder="Writer name" className="w-full p-3.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Total Pages</label>
                  <input type="number" placeholder="Total pages" className="w-full p-3.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm" value={newBook.pages} onChange={e => setNewBook({...newBook, pages: e.target.value})} required />
                </div>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all active:scale-[0.98] mt-2">
                  Add to Library
                </button>
              </form>
            </div>
          </div>

          {/* Right Section: Chart & My Library */}
          <div className="lg:col-span-8 space-y-10">
            {/* Chart Container - Responsive Height */}
            <div className="bg-white p-2 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-50 overflow-hidden">
              <ReadingChart data={logs} />
            </div>

            {/* Section Title */}
            <div className="flex justify-between items-center px-2">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <Library className="text-indigo-600" size={24} /> My Library
              </h2>
              <div className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-bold border border-indigo-100">
                {books.length} Books
              </div>
            </div>

            {/* Book Cards Grid: 1 col mobile, 2 col tablet+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
              {books.length === 0 ? (
                <div className="col-span-full py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-slate-400">
                  <p className="font-bold italic">No books in your library yet...</p>
                </div>
              ) : (
                books.map(book => {
                  const totalRead = logs
                    .filter(log => log.bookId === book.id)
                    .reduce((sum, log) => sum + log.pages, 0);
                  const percentage = Math.min(Math.round((totalRead / book.pages) * 100), 100);

                  return (
                    <div key={book.id} className="bg-white p-6 rounded-[2rem] border border-slate-50 flex flex-col justify-between shadow-lg shadow-slate-200/40 hover:shadow-indigo-100/50 transition-all duration-300 group">
                      <div className="flex justify-between items-start mb-6">
                        <div className="space-y-1">
                          <h3 className="font-bold text-xl text-slate-800 group-hover:text-indigo-600 transition-colors">{book.title}</h3>
                          <p className="text-xs font-bold text-slate-400 tracking-wide uppercase">by {book.author}</p>
                        </div>
                        <button onClick={() => deleteBook(book.id)} className="p-2 text-slate-200 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all">
                          <Trash2 size={20}/>
                        </button>
                      </div>

                      {/* Professional Progress Section */}
                      <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 mb-6">
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reading Progress</span>
                          <span className="text-sm font-black text-indigo-600">{percentage}%</span>
                        </div>
                        <div className="w-full bg-white rounded-full h-2.5 p-0.5 border border-slate-100">
                          <div 
                            className="bg-indigo-500 h-full rounded-full transition-all duration-1000 shadow-md shadow-indigo-100" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500">
                          <span>{totalRead} read</span>
                          <span className="text-slate-300">/</span>
                          <span>{book.pages} pages</span>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-slate-50">
                        {/* ReadingLog will handle input styling */}
                        <ReadingLog bookId={book.id} userId={user.uid} />
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
