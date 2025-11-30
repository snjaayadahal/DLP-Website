# Frontend Integration Guide

## Setup Axios in Your Frontend

### 1. Install Axios
```bash
npm install axios
```

### 2. Create API Configuration File

Create `src/utils/api.js` or `src/config/api.js`:

```javascript
import axios from 'axios';

// Base URL for API
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## Example API Calls

### Authentication

#### 1. User Signup
```javascript
import api from './utils/api';

const signup = async (userData) => {
  try {
    const response = await api.post('/auth/signup', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
    });
    
    // Save token and user data
    localStorage.setItem('token', response.data.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user));
    
    return response.data;
  } catch (error) {
    console.error('Signup error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 2. User Login
```javascript
const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    
    // Save token and user data
    localStorage.setItem('token', response.data.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data.user));
    
    return response.data;
  } catch (error) {
    console.error('Login error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 3. Get Current User
```javascript
const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data.data.user;
  } catch (error) {
    console.error('Get user error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 4. Logout
```javascript
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
};
```

---

### Services

#### 1. Get All Services
```javascript
const getServices = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.isActive !== undefined) params.append('isActive', filters.isActive);
    
    const response = await api.get(`/services?${params.toString()}`);
    return response.data.data.services;
  } catch (error) {
    console.error('Get services error:', error.response?.data?.message);
    throw error;
  }
};

// Usage
const services = await getServices({ category: 'Wedding Photography' });
```

#### 2. Get Single Service
```javascript
const getService = async (serviceId) => {
  try {
    const response = await api.get(`/services/${serviceId}`);
    return response.data.data.service;
  } catch (error) {
    console.error('Get service error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 3. Create Service (Admin)
```javascript
const createService = async (serviceData, imageFile) => {
  try {
    const formData = new FormData();
    formData.append('title', serviceData.title);
    formData.append('description', serviceData.description);
    formData.append('price', serviceData.price);
    formData.append('category', serviceData.category);
    formData.append('features', JSON.stringify(serviceData.features));
    formData.append('duration', serviceData.duration);
    formData.append('image', imageFile);
    
    const response = await api.post('/services', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  } catch (error) {
    console.error('Create service error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 4. Delete Service (Admin)
```javascript
const deleteService = async (serviceId) => {
  try {
    const response = await api.delete(`/services/${serviceId}`);
    return response.data;
  } catch (error) {
    console.error('Delete service error:', error.response?.data?.message);
    throw error;
  }
};
```

---

### Gallery

#### 1. Get Gallery Items
```javascript
const getGalleryItems = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.mediaType) params.append('mediaType', filters.mediaType);
    if (filters.isFeatured !== undefined) params.append('isFeatured', filters.isFeatured);
    
    const response = await api.get(`/gallery?${params.toString()}`);
    return response.data.data.galleryItems;
  } catch (error) {
    console.error('Get gallery error:', error.response?.data?.message);
    throw error;
  }
};

// Usage
const images = await getGalleryItems({ mediaType: 'image', category: 'Wedding' });
```

#### 2. Upload Gallery Item (Admin)
```javascript
const uploadGalleryItem = async (galleryData, mediaFile) => {
  try {
    const formData = new FormData();
    formData.append('title', galleryData.title);
    formData.append('description', galleryData.description);
    formData.append('category', galleryData.category);
    formData.append('tags', JSON.stringify(galleryData.tags));
    formData.append('isFeatured', galleryData.isFeatured);
    formData.append('media', mediaFile);
    
    const response = await api.post('/gallery', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  } catch (error) {
    console.error('Upload gallery error:', error.response?.data?.message);
    throw error;
  }
};
```

---

### Bookings

#### 1. Submit Booking
```javascript
const submitBooking = async (bookingData) => {
  try {
    const response = await api.post('/bookings', {
      name: bookingData.name,
      email: bookingData.email,
      phone: bookingData.phone,
      eventType: bookingData.eventType,
      eventDate: bookingData.eventDate,
      venue: bookingData.venue,
      budget: bookingData.budget,
      message: bookingData.message,
    });
    
    return response.data;
  } catch (error) {
    console.error('Submit booking error:', error.response?.data?.message);
    throw error;
  }
};

// Usage
const result = await submitBooking({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  eventType: 'Wedding',
  eventDate: '2024-12-25',
  venue: 'Grand Hotel',
  budget: '1,00,000 - 2,00,000',
  message: 'Looking for full day coverage',
});
```

#### 2. Get All Bookings (Admin)
```javascript
const getBookings = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.eventType) params.append('eventType', filters.eventType);
    
    const response = await api.get(`/bookings?${params.toString()}`);
    return response.data.data.bookings;
  } catch (error) {
    console.error('Get bookings error:', error.response?.data?.message);
    throw error;
  }
};
```

#### 3. Update Booking Status (Admin)
```javascript
const updateBookingStatus = async (bookingId, status, notes) => {
  try {
    const response = await api.put(`/bookings/${bookingId}`, {
      status,
      notes,
    });
    return response.data;
  } catch (error) {
    console.error('Update booking error:', error.response?.data?.message);
    throw error;
  }
};
```

---

### Reviews

#### 1. Get Reviews
```javascript
const getReviews = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.isFeatured !== undefined) params.append('isFeatured', filters.isFeatured);
    if (filters.eventType) params.append('eventType', filters.eventType);
    
    const response = await api.get(`/reviews?${params.toString()}`);
    return response.data.data.reviews;
  } catch (error) {
    console.error('Get reviews error:', error.response?.data?.message);
    throw error;
  }
};

// Usage - Get featured reviews
const featuredReviews = await getReviews({ isFeatured: true });
```

#### 2. Submit Review
```javascript
const submitReview = async (reviewData) => {
  try {
    const response = await api.post('/reviews', {
      name: reviewData.name,
      email: reviewData.email,
      rating: reviewData.rating,
      comment: reviewData.comment,
      eventType: reviewData.eventType,
    });
    
    return response.data;
  } catch (error) {
    console.error('Submit review error:', error.response?.data?.message);
    throw error;
  }
};
```

---

### Admin Dashboard

#### 1. Get Dashboard Statistics
```javascript
const getDashboardStats = async () => {
  try {
    const response = await api.get('/admin/stats');
    return response.data.data;
  } catch (error) {
    console.error('Get stats error:', error.response?.data?.message);
    throw error;
  }
};

// Usage
const stats = await getDashboardStats();
console.log('Total Bookings:', stats.overview.totalBookings);
console.log('Pending Bookings:', stats.overview.pendingBookings);
console.log('Average Rating:', stats.overview.averageRating);
```

---

## React Component Examples

### Service List Component
```jsx
import React, { useState, useEffect } from 'react';
import api from '../utils/api';

function ServiceList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/services');
      setServices(response.data.data.services);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch services');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="service-list">
      {services.map((service) => (
        <div key={service._id} className="service-card">
          <img src={service.image.url} alt={service.title} />
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <p className="price">₹{service.price.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default ServiceList;
```

### Booking Form Component
```jsx
import React, { useState } from 'react';
import api from '../utils/api';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    venue: '',
    budget: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/bookings', formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: 'Wedding',
        eventDate: '',
        venue: '',
        budget: '',
        message: '',
      });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit booking');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (success) {
    return <div className="success">Booking submitted! We'll contact you soon.</div>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <select name="eventType" value={formData.eventType} onChange={handleChange}>
        <option value="Wedding">Wedding</option>
        <option value="Pre-Wedding">Pre-Wedding</option>
        <option value="Birthday Party">Birthday Party</option>
        <option value="Corporate Event">Corporate Event</option>
        <option value="Other">Other</option>
      </select>
      <input
        type="date"
        name="eventDate"
        value={formData.eventDate}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="venue"
        placeholder="Venue"
        value={formData.venue}
        onChange={handleChange}
      />
      <select name="budget" value={formData.budget} onChange={handleChange}>
        <option value="">Select Budget</option>
        <option value="Under 50,000">Under ₹50,000</option>
        <option value="50,000 - 1,00,000">₹50,000 - ₹1,00,000</option>
        <option value="1,00,000 - 2,00,000">₹1,00,000 - ₹2,00,000</option>
        <option value="2,00,000 - 5,00,000">₹2,00,000 - ₹5,00,000</option>
        <option value="Above 5,00,000">Above ₹5,00,000</option>
      </select>
      <textarea
        name="message"
        placeholder="Additional Details"
        value={formData.message}
        onChange={handleChange}
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Booking'}
      </button>
    </form>
  );
}

export default BookingForm;
```

---

## Environment Variables for Frontend

Create `.env` file in your frontend project:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Then use it in your API configuration:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

---

## Notes

1. **CORS**: The backend is configured to accept requests from `http://localhost:3000` by default. Update `FRONTEND_URL` in backend `.env` for production.

2. **File Uploads**: Use `FormData` for file uploads (services and gallery).

3. **Authentication**: Store JWT token in `localStorage` and include it in all protected requests.

4. **Error Handling**: Always handle errors gracefully and show user-friendly messages.

5. **Loading States**: Show loading indicators while fetching data.

6. **Production**: Update API URLs for production deployment.

