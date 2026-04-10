import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const { _id, title, date, location, description, image, attendiesCount } = event;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-2">{formatDate(date)}</p>
        <p className="text-gray-500 text-sm mb-2">{location}</p>
        <p className="text-gray-600 text-sm line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-500">
            {attendiesCount || 0} attending
          </span>
          <Link
            to={`/events/${_id}`}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;