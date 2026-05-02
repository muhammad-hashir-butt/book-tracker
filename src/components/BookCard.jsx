import React from 'react';
import { Trash2, BookOpenCheck } from 'lucide-react';
import ReadingLog from './ReadingLog';

const BookCard = ({ book, onDelete, userId }) => {
  // Percentage calculation (Example: agar humne total pages parhay hon)
  // Abhi ke liye hum static dikha rahe hain, aap isse logs ke sum se calculate kar sakte hain
  const progress = 0; 

  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <BookOpenCheck size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 leading-tight group-hover:text-indigo-600 transition-colors">
              {book.title}
            </h3>
            <p className="text-xs text-gray-500 font-medium">by {book.author}</p>
          </div>
        </div>
        <button 
          onClick={() => onDelete(book.id)} 
          className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all"
        >
          <Trash2 size={18}/>
        </button>
      </div>

      {/* Progress Bar Area */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
          <span>Progress</span>
          <span>{book.pages} Pages Total</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Daily Reading Log Form */}
      <div className="pt-4 border-t border-gray-50">
        <p className="text-[11px] font-semibold text-gray-400 mb-2 uppercase">Log Today's Reading</p>
        <ReadingLog bookId={book.id} userId={userId} />
      </div>
    </div>
  );
};

export default BookCard;
