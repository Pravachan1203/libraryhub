import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import CustomNavbar from '../components/CustomNavbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      <CustomNavbar />
      
      {/* Welcome Section */}
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-orange-100 rounded-full">
              <BookOpen className="h-16 w-16 text-orange-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to{' '}
            <span className="text-orange-600">LibraryHub</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your digital library companion for discovering and managing books
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/books"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Browse Books
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-orange-600 bg-white border-2 border-orange-600 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
