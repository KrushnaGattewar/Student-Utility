import { College, Listing, User, Vendor } from '../types';

export const mockColleges: College[] = [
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
];

export const mockListings: Listing[] = [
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
  },
  {
    id: '3',
    vendorId: 'v3',
    category: 'laundry',
    title: 'NanoClean Laundry',
    description: 'AI-powered laundry service with pickup and delivery',
    price: 100,
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
    amenities: ['Pickup/Delivery', 'Eco-friendly', 'Same Day Service'],
    deliveryAvailable: true,
    deliveryCharges: 30,
    location: 'Innovation Institute Area',
    coordinates: [30.2672, -97.7431],
    collegeId: '2',
    status: 'approved',
    rating: 4.3,
    reviews: []
  },
  {
    id: '4',
    vendorId: 'v4',
    category: 'stationery',
    title: 'Digital Supplies Hub',
    description: 'Smart stationery and tech accessories for students',
    price: 50,
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
    amenities: ['Digital Tools', 'Bulk Orders', 'Student Discounts'],
    deliveryAvailable: true,
    deliveryCharges: 25,
    location: 'Innovation Institute',
    coordinates: [30.2672, -97.7431],
    collegeId: '2',
    status: 'approved',
    rating: 4.6,
    reviews: []
  }
];

export const mockUsers: User[] = [
  { id: '1', email: 'student@test.com', role: 'student', name: 'Alex Student' },
  { id: '2', email: 'vendor@test.com', role: 'vendor', name: 'Business Owner' },
  { id: '3', email: 'admin@test.com', role: 'admin', name: 'System Admin' }
];

export const mockVendors: Vendor[] = [
  {
    id: 'v1',
    name: 'John Doe',
    email: 'john@cyberstay.com',
    businessName: 'CyberStay Hostel',
    phone: '+1234567890',
    verificationDocs: ['license.pdf', 'registration.pdf'],
    status: 'approved',
    listings: [mockListings[0]]
  },
  {
    id: 'v2',
    name: 'Jane Smith',
    email: 'jane@quantum.com',
    businessName: 'Quantum Kitchen',
    phone: '+1234567891',
    verificationDocs: ['food_license.pdf'],
    status: 'approved',
    listings: [mockListings[1]]
  }
];