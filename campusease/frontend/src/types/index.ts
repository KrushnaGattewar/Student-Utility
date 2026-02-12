export interface User {
  id: string;
  email: string;
  role: 'student' | 'vendor' | 'admin';
  name: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  coordinates: [number, number];
}

export interface Listing {
  id: string;
  vendorId: string;
  category: 'hostel' | 'mess' | 'laundry' | 'stationery';
  title: string;
  description: string;
  price: number;
  images: string[];
  amenities: string[];
  deliveryAvailable: boolean;
  deliveryCharges: number;
  location: string;
  coordinates: [number, number];
  collegeId: string;
  status: 'pending' | 'approved' | 'rejected';
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  businessName: string;
  phone: string;
  verificationDocs: string[];
  status: 'pending' | 'approved' | 'rejected';
  listings: Listing[];
}