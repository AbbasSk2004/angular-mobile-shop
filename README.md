# Mobile Shop - E-commerce Application

A modern, responsive e-commerce web application built with Angular 17 and Express.js, featuring a complete mobile shop experience with user authentication, product management, and admin panel.

## 🚀 Features

### Frontend (Angular)
- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Product Catalog**: Browse and view detailed product information
- **User Authentication**: Secure login and registration system
- **Admin Panel**: Complete product management interface
- **Image Upload**: Support for product image uploads
- **Modern UI**: Clean, professional interface with carousel and featured sections

### Backend (Express.js)
- **RESTful API**: Complete CRUD operations for products and users
- **User Management**: Registration, login with password hashing
- **File Upload**: Image upload with Multer middleware
- **Database**: JSON-based database with LowDB
- **CORS Support**: Cross-origin resource sharing enabled
- **Security**: Password hashing with bcryptjs

## 🛠️ Tech Stack

### Frontend
- **Angular 17** - Modern web framework
- **Bootstrap 5** - CSS framework for responsive design
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **Angular Router** - Client-side routing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **LowDB** - Lightweight JSON database
- **Multer** - File upload middleware
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **Angular CLI** (v17 or higher)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd mobile-shop-new
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 4. Start the Development Servers

#### Start the Backend Server (Terminal 1)
```bash
cd server
npm start
```
The backend server will run on `http://localhost:3000`

#### Start the Frontend Development Server (Terminal 2)
```bash
ng serve
```
The frontend application will run on `http://localhost:4200`

## 📁 Project Structure

```
mobile-shop-new/
├── src/                          # Angular source code
│   ├── app/
│   │   ├── common/               # Shared components
│   │   │   └── layout/           # Layout components (navbar, footer)
│   │   ├── pages/                # Page components
│   │   │   ├── admin/            # Admin panel
│   │   │   ├── home/             # Home page components
│   │   │   ├── login/            # Authentication
│   │   │   └── product-detail/   # Product details
│   │   └── services/             # Angular services
│   └── assets/                   # Static assets
├── server/                       # Express.js backend
│   ├── uploads/                  # Uploaded images (gitignored)
│   ├── db.json                   # Database file (gitignored)
│   ├── server.js                 # Main server file
│   └── package.json              # Server dependencies
├── .gitignore                    # Git ignore rules
└── README.md                     # This file
```

## 🔧 Available Scripts

### Frontend Scripts
```bash
# Development server
ng serve

# Build for production
ng build

# Build with watch mode
ng build --watch

# Run unit tests
ng test

# Generate new component
ng generate component component-name
```

### Backend Scripts
```bash
# Start server
npm start

# Start with nodemon (development)
npm run dev
```

## 🌐 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Products
- `GET /api/items` - Get all products
- `GET /api/items/:id` - Get product by ID
- `POST /api/items` - Create new product
- `PUT /api/items/:id` - Update product
- `DELETE /api/items/:id` - Delete product

### File Upload
- `POST /api/upload` - Upload product image

## 🔐 Environment Variables

Create a `.env` file in the server directory for production configuration:

```env
PORT=3000
JWT_SECRET=your-secret-key
DB_PATH=./db.json
UPLOAD_PATH=./uploads
```

## 🚀 Deployment

### Frontend Deployment
1. Build the Angular application:
```bash
ng build --prod
```

2. Deploy the `dist/` folder to your hosting service (Netlify, Vercel, etc.)

### Backend Deployment
1. Set up environment variables
2. Deploy to platforms like Heroku, Railway, or DigitalOcean
3. Ensure the uploads directory is properly configured

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Created as part of Advanced Web Development coursework.

## 🆘 Support

If you encounter any issues or have questions, please:
1. Check the existing issues
2. Create a new issue with detailed information
3. Contact the development team

## 🔄 Version History

- **v1.0.0** - Initial release with basic e-commerce functionality
- **v1.1.0** - Added admin panel and image upload
- **v1.2.0** - Enhanced UI and responsive design

---

**Note**: This application is configured for development. For production deployment, ensure you:
- Set up proper environment variables
- Configure a production database
- Implement proper security measures
- Set up SSL certificates
- Configure proper CORS policies
