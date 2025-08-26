import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Trash2, ExternalLink, AlertCircle } from 'lucide-react';
import CustomNavbar from '../components/CustomNavbar';

const ReadingList = () => {
  const [readingList, setReadingList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [removing, setRemoving] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    setUser(JSON.parse(userData));
    fetchReadingList();
  }, [navigate]);

  const fetchReadingList = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/api/reading-list', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        // Filter out items where book is null or undefined
        const validItems = data.filter(item => item.book);
        setReadingList(validItems);
      } else if (response.status === 401) {
        // Only redirect if token is actually invalid
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    } catch (error) {
      console.error('Error fetching reading list:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromList = async (itemId) => {
    setRemoving(itemId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:4000/api/reading-list/${itemId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setReadingList(readingList.filter(item => item._id !== itemId));
      } else {
        alert('Failed to remove book from reading list');
      }
    } catch (error) {
      alert('Error removing book from reading list');
    } finally {
      setRemoving(null);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CustomNavbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Reading List</h1>
          <p className="text-gray-600">
            Your personal collection of books to read
          </p>
        </div>

        {/* Reading List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : readingList.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your reading list is empty</h3>
            <p className="text-gray-600 mb-6">
              Start building your reading list by exploring our book collection
            </p>
            <button
              onClick={() => navigate('/books')}
              className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Browse Books
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {readingList.map((item) => {
              // Skip items where book is null or undefined
              if (!item.book) {
                return null;
              }

              return (
                <div key={item._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-20 bg-orange-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="h-8 w-8 text-orange-600" />
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.book.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-2">
                    by {item.book.author}
                  </p>
                  
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                    {item.book.description || 'No description available'}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                     
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.book.availability === 'Available' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {item.book.availability}
                    </span>
                  </div>

                  {item.notes && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600">
                        <strong>Notes:</strong> {item.notes}
                      </p>
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <button
                      onClick={() => removeFromList(item._id)}
                      disabled={removing === item._id}
                      className="w-full flex items-center justify-center px-3 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                    >
                      {removing === item._id ? (
                        'Removing...'
                      ) : (
                        <>
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove from List
                        </>
                      )}
                    </button>
                    
                    {item.book.sourceLink && (
                      <a
                        href={item.book.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Details
                      </a>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Added on {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Stats */}
        {readingList.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading List Stats</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">{readingList.length}</p>
                <p className="text-sm text-gray-600">Total Books</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {readingList.filter(item => item.book && item.book.availability === 'Available').length}
                </p>
                <p className="text-sm text-gray-600">Available Books</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {readingList.filter(item => item.notes && item.notes.trim()).length}
                </p>
                <p className="text-sm text-gray-600">Books with Notes</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingList;
