# CampusEase - Smart Campus Services Platform

A futuristic, mechanical-themed web platform connecting college students with local business services.

## 🚀 Features

### Student Portal
- Search facilities by college name
- Browse 4 categories: Hostels, Mess/Hotels, Laundry, Stationery
- View detailed listings with photos, prices, amenities
- Filter by price, distance, delivery options
- Interactive map view
- Contact vendors and leave reviews

### Vendor Portal
- Secure registration and login
- Add and manage business listings
- Upload verification documents
- Track listing status (Pending/Approved/Rejected)
- Performance dashboard

### Admin Portal
- Approve/reject vendor listings
- Manage users, listings, and colleges
- View analytics and activity logs
- System administration tools

## 🎨 Design Features

- **Dark metallic theme** with neon blue highlights
- **Orbitron & JetBrains Mono** fonts for futuristic feel
- **Animated dashboard** with glowing borders
- **Gear/circuit backgrounds** for mechanical theme
- **Smooth transitions** using Framer Motion
- **Fully responsive** design with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (configurable)
- **Routing**: React Router v6
- **Icons**: React Icons
- **Maps**: Leaflet (React Leaflet)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

## 🔧 Configuration

### Environment Variables
Create `.env` file in backend directory:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
MONGODB_URI=mongodb://localhost:27017/campusease
```

## 🎯 Demo Credentials

### Student Login
- Email: `student@test.com`
- Role: Student

### Vendor Login
- Email: `vendor@test.com`
- Role: Vendor

### Admin Login
- Email: `admin@test.com`
- Role: Admin

## 📱 Mobile Responsive

The platform is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🗺️ Sample Data

The platform includes mock data for:
- **2 Sample Colleges**: Tech University, Innovation Institute
- **4 Service Categories**: Hostels, Mess/Hotels, Laundry, Stationery
- **Multiple Listings** per category with realistic data

## 🔐 Security Features

- Role-based authentication
- JWT token management
- Input validation
- Secure file uploads
- Admin verification system

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy dist folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Set environment variables
# Deploy to your preferred platform
```

## 📊 API Endpoints

### Public Routes
- `GET /api/colleges` - Get all colleges
- `GET /api/listings` - Get listings (with filters)
- `POST /api/auth/login` - User authentication

### Protected Routes
- `POST /api/listings` - Create new listing (Vendor)
- `PUT /api/listings/:id/status` - Update listing status (Admin)
- `GET /api/admin/stats` - Get admin statistics (Admin)

## 🎨 Customization

### Colors
Modify `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  'cyber-dark': '#0a0a0a',
  'cyber-gray': '#1a1a1a',
  'cyber-blue': '#00d4ff',
  // Add your custom colors
}
```

### Animations
Custom animations are defined in `tailwind.config.js` and can be modified or extended.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- React Icons for the comprehensive icon library

---

**CampusEase** - Connecting students with campus services through futuristic technology! 🚀