import axiosInstance from './axios';

export const getEvents = async (params = {}) => {
  const response = await axiosInstance.get('/events', { params });
  return response.data;
};

export const getEventById = async (id) => {
  const response = await axiosInstance.get(`/events/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await axiosInstance.post('/events', eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await axiosInstance.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await axiosInstance.delete(`/events/${id}`);
  return response.data;
};

export const rsvpEvent = async (id, status) => {
  const response = await axiosInstance.post(`/events/${id}/rsvp`, { status });
  return response.data;
};

export const getEventReviews = async (id, params = {}) => {
  const response = await axiosInstance.get(`/events/${id}/reviews`, { params });
  return response.data;
};

export const createEventReview = async (id, reviewData) => {
  const response = await axiosInstance.post(`/events/${id}/reviews`, reviewData);
  return response.data;
};

export const getUpcomingEvents = async (params = {}) => {
  const response = await axiosInstance.get('/events', { 
    params: { ...params, upcoming: true } 
  });
  return response.data;
};

export const getMyEvents = async () => {
  const response = await axiosInstance.get('/events/my-events');
  return response.data;
};