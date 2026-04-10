import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { getMyEvents } from '../api/eventService';

const Dashboard = () => {
  const { user } = useAuth();
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('organized');

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    setLoading(true);
    try {
      const data = await getMyEvents();
      setMyEvents(data);
    } catch (error) {
      console.error('Failed to fetch my events:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name || user?.email}</p>
      </div>

      <div className="flex gap-4 mb-6">
        <Link
          to="/events/create"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Create New Event
        </Link>
      </div>

      <div className="mb-6">
        <div className="border-b">
          <nav className="-mb-px flex gap-8">
            <button
              onClick={() => setActiveTab('organized')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'organized'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              My Organized Events
            </button>
            <button
              onClick={() => setActiveTab('attending')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'attending'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Events I'm Attending
            </button>
          </nav>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : myEvents.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            You haven't {activeTab === 'organized' ? 'organized' : 'attended'} any events yet.
          </p>
          {activeTab === 'organized' && (
            <Link to="/events/create" className="text-blue-500 hover:underline">
              Create your first event
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;