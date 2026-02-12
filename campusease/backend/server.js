const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock Data
const mockData = {
  colleges: [
    {
      id: '1',
      name: 'Tech University',
      location: 'Silicon Valley, CA',
      coordinates: [37.4419, -122.1430]
    },
    {
      id: '2',
      name: 'Innovation Institute',
      location: 'Austin, TX',
      coordinates: [30.2672, -97.7431]
    }
  ],
  users: [
    { id: '1', email: 'student@test.com', role: 'student', name: 'Alex Student' },
    { id: '2', email: 'vendor@test.com', role: 'vendor', name: 'Business Owner' },
    { id: '3', email: 'admin@test.com', role: 'admin', name: 'System Admin' }
  ],
  listings: [
    {
      id: '1',
      vendorId: 'v1',
      category: 'hostel',
      title: 'CyberStay Hostel',
      description: 'Modern hostel with high-tech amenities and 24/7 security',
      price: 800,
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
      amenities: ['WiFi', 'AC', 'Laundry', 'Security', 'Parking'],
      deliveryAvailable: false,
      deliveryCharges: 0,
      location: 'Near Tech University',
      coordinates: [37.4419, -122.1430],
      collegeId: '1',
      status: 'approved',
      rating: 4.5,
      reviews: []
    },
    {
      id: '2',
      vendorId: 'v2',
      category: 'mess',
      title: 'Quantum Kitchen',
      description: 'Healthy meals with molecular gastronomy techniques',
      price: 200,
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
      amenities: ['Organic Food', 'Custom Diet', '24/7 Service'],
      deliveryAvailable: true,
      deliveryCharges: 50,
      location: 'Tech University Campus',
      coordinates: [37.4419, -122.1430],
      collegeId: '1',
      status: 'approved',
      rating: 4.8,
      reviews: []
    }
  ]
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'CampusEase API is running' });
});

app.get('/api/colleges', (req, res) => {
  res.json(mockData.colleges);
});

app.get('/api/listings', (req, res) => {
  const { category, collegeId } = req.query;
  let filteredListings = mockData.listings;
  
  if (category) {
    filteredListings = filteredListings.filter(listing => listing.category === category);
  }
  
  if (collegeId) {
    filteredListings = filteredListings.filter(listing => listing.collegeId === collegeId);
  }
  
  res.json(filteredListings);
});

app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;
  const user = mockData.users.find(u => u.email === email && u.role === role);
  
  if (user) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.post('/api/listings', (req, res) => {
  const newListing = {
    id: Date.now().toString(),
    ...req.body,
    status: 'pending',
    rating: 0,
    reviews: []
  };
  
  mockData.listings.push(newListing);
  res.json({ success: true, listing: newListing });
});

app.put('/api/listings/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const listing = mockData.listings.find(l => l.id === id);
  if (listing) {
    listing.status = status;
    res.json({ success: true, listing });
  } else {
    res.status(404).json({ success: false, message: 'Listing not found' });
  }
});

app.get('/api/admin/stats', (req, res) => {
  const stats = {
    totalUsers: mockData.users.length,
    totalListings: mockData.listings.length,
    approvedListings: mockData.listings.filter(l => l.status === 'approved').length,
    pendingListings: mockData.listings.filter(l => l.status === 'pending').length
  };
  
  res.json(stats);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 CampusEase API server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
});