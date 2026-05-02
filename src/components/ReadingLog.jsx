import React, { useState } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const ReadingLog = ({ bookId, userId }) => {
  const [pages, setPages] = useState('');

  const handleLog = async (e) => {
    e.preventDefault();
    if (!pages || pages <= 0) return;

    try {
      await addDoc(collection(db, `users/${userId}/logs`), {
        bookId: bookId,
        pagesRead: Number(pages),
        date: serverTimestamp(),
      });
      setPages('');
      // Alert ko thora professional rakha hai
      console.log("Progress logged successfully!");
    } catch (err) {
      console.error("Error logging pages: ", err);
    }
  };

  return (
    <div className="mt-2 bg-slate-50/50 p-2 rounded-2xl border border-slate-100">
      <form onSubmit={handleLog} className="flex gap-2 items-center">
        <div className="relative flex-1">
          <input 
            type="number" 
            placeholder="Pages read..." 
            className="w-full pl-3 pr-2 py-2.5 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-300 font-medium"
            value={pages}
            onChange={(e) => setPages(e.target.value)}
            required
          />
        </div>
        <button 
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-100 flex-shrink-0"
        >
          Log
        </button>
      </form>
    </div>
  );
};

export default ReadingLog;
