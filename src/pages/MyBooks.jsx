import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { useAuth } from '../context/AuthContext'; // Path fixed
import { collection, query, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import BookCard from '../components/BookCard';
import Layout from '../components/Layout';
import { BookOpen } from 'lucide-react';

const MyBooks = () => {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Users ki sub-collection 'books' se data fetch karna
    const q = query(collection(db, `users/${user.uid}/books`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const booksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setBooks(booksData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const deleteBook = async (id) => {
    if (window.confirm("Kiya aap waqai yeh kitab library se hatana chahte hain?")) {
      await deleteDoc(doc(db, `users/${user.uid}/books`, id));
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
            <BookOpen className="text-indigo-600" size={32} />
            My Library
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Aapki collection mein kul <span className="text-indigo-600">{books.length}</span> kitabein hain.
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <span className="ml-3 text-gray-600 font-bold">Loading your library...</span>
          </div>
        ) : books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <BookCard 
                key={book.id} 
                book={book} 
                onDelete={deleteBook} 
                userId={user.uid} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 shadow-inner">
            <div className="text-gray-400 mb-4 text-lg">Library khali hai! 📚</div>
            <a href="/" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
              + Add Your First Book
            </a>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyBooks;
