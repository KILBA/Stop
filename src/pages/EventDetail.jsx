import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { getEventById, rsvpEvent, getEventReviews, createEventReview, deleteEvent } from '../api/eventService';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rsvpStatus, setRsvpStatus] = useState('going');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    setLoading(true);
    try {
      const data = await getEventById(id);
      setEvent(data);
      if (data.reviews) {
        setReviews(data.reviews);
      }
    } catch (error) {
      console.error('Failed to fetch event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRSVP = async () => {
    try {
      await rsvpEvent(id, rsvpStatus);
      setEvent((prev) => ({ ...prev, isUserRSVPd: true }));
      alert('RSVP successful!');
    } catch (error) {
      console.error('Failed to RSVP:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        navigate('/');
      } catch (error) {
        console.error('Failed to delete event:', error);
      }
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await createEventReview(id, newReview);
      setShowReviewForm(false);
      setNewReview({ rating: 5, comment: '' });
      fetchEvent();
    } catch (error) {
      console.error('Failed to submit review:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!event) {
    return <div className="text-center py-12">Event not found</div>;
  }

  const isOwner = user && event.organizerId === user.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {event.image && (
          <img src={event.image} alt={event.title} className="w-full h-64 object-cover" />
        )}
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{event.title}</h1>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-600">{formatDate(event.date)}</span>
            <span className="text-gray-600">{event.location}</span>
            {event.category && (
              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                {event.category}
              </span>
            )}
          </div>
          
          <p className="text-gray-700 mb-8">{event.description}</p>

          {isAuthenticated && !isOwner && (
            <div className="flex items-center gap-4 mb-8">
              <select
                value={rsvpStatus}
                onChange={(e) => setRsvpStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md"
              >
                <option value="going">Going</option>
                <option value="maybe">Maybe</option>
                <option value="not_going">Not Going</option>
              </select>
              <button
                onClick={handleRSVP}
                disabled={event.isUserRSVPd}
                className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {event.isUserRSVPd ? 'RSVPed' : 'RSVP'}
              </button>
            </div>
          )}

          {isOwner && (
            <div className="flex gap-4 mb-8">
              <Link
                to={`/events/${id}/edit`}
                className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit Event
              </Link>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete Event
              </button>
            </div>
          )}

          <div className="border-t pt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Reviews</h2>
              {isAuthenticated && !isOwner && (
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  {showReviewForm ? 'Cancel' : 'Write Review'}
                </button>
              )}
            </div>

            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className="mb-8 bg-gray-50 p-4 rounded-lg">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating
                  </label>
                  <StarRating
                    rating={newReview.rating}
                    onRatingChange={(rating) => setNewReview((prev) => ({ ...prev, rating }))}
                    interactive
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comment
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Submit Review
                </button>
              </form>
            )}

            {reviews.length === 0 ? (
              <p className="text-gray-500">No reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review._id} className="border-b pb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium">{review.userName}</span>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;