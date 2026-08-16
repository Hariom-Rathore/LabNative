# 🗄️ Lab Vault - Digital Laboratory Project Repository

> A MERN stack web application for college laboratories to create a digital repository where students can upload and share their laboratory projects.

## 🚀 Tech Stack

**Frontend**
- React 18
- Vite (Build tool)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- React Router DOM (Routing)
- Axios (HTTP client)
- React Icons (Icons)
- React Hot Toast (Notifications)

**Backend**
- Node.js
- Express.js
- MongoDB (via Mongoose ODM)
- Cloudinary (File storage)
- JWT (Admin authentication)
- Express Validator (Validation)
- Multer (File upload middleware)

## 📋 Features

- **Project Submission**: Students can submit projects without login (multi-step form)
- **Admin Dashboard**: Approve, reject, edit, and delete projects
- **Search & Filter**: Search by project name, technology, department, student, guide, year
- **Category System**: Browse projects by categories (Arduino, IoT, ML, etc.)
- **Project Views**: Track views and downloads
- **Responsive Design**: Works on all device sizes
- **Dark Mode**: Beautiful dark mode support
- **SEO Friendly**: Optimized for search engines
- **Cloudinary Integration**: Images, documents, and files stored on Cloudinary
- **File Uploads**: PDF, PPT, ZIP, images, circuit diagrams
- **Loading Skeletons**: Smooth loading experience
- **Pagination**: Efficient pagination for large datasets
- **404 Page**: Custom not-found page
- **Toast Notifications**: User feedback on actions

## 📁 Folder Structure

```
lab-vault/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── projectController.js
│   │   ├── categoryController.js
│   │   ├── adminController.js
│   │   └── adminProjectController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── asyncHandler.js
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── models/
│   │   ├── Project.js
│   │   ├── Category.js
│   │   ├── Admin.js
│   │   └── Analytics.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── adminAuthRoutes.js
│   │   └── adminProjectRoutes.js
│   ├── services/
│   ├── utils/
│   │   └── cloudinaryUpload.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── DarkModeToggle.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── ProjectCardSkeleton.jsx
│   │   │   ├── CategoryCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── home/
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── StatsSection.jsx
│   │   │   │   ├── FeaturedProjects.jsx
│   │   │   │   ├── LatestProjects.jsx
│   │   │   │   ├── PopularProjects.jsx
│   │   │   │   ├── CategorySection.jsx
│   │   │   │   ├── ProjectGallery.jsx
│   │   │   │   └── FAQSection.jsx
│   │   │   └── admin/
│   │   │       ├── AdminSidebar.jsx
│   │   │       └── AdminHeader.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProjectsPage.jsx
│   │   │   ├── CategoriesPage.jsx
│   │   │   ├── ProjectDetailPage.jsx
│   │   │   ├── SubmitProjectPage.jsx
│   │   │   ├── AboutLabPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLoginPage.jsx
│   │   │       ├── AdminDashboardPage.jsx
│   │   │       ├── AdminProjectsPage.jsx
│   │   │       ├── AdminAnalyticsPage.jsx
│   │   │       ├── AdminFilesPage.jsx
│   │   │       └── AdminSettingsPage.jsx
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx
│   │   │   └── AdminLayout.jsx
│   │   ├── hooks/
│   │   │   ├── useProjects.js
│   │   │   └── useCategories.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   ├── helpers.js
│   │   │   └── toast.js
│   │   ├── contexts/
│   │   │   ├── ThemeContext.jsx
│   │   │   └── AdminAuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── README.md
└── .gitignore
```

## 🛠️ Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/lab-vault.git
cd lab-vault
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Set up Environment Variables

**Backend** - Create `.env` in `backend/` directory:

```env
# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/labvault?retryWrites=true&w=majority

# JWT Secret - Generate a strong secret
JWT_SECRET=your_very_strong_jwt_secret_key_here

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Server
PORT=5000
NODE_ENV=development
```

**Frontend** - Create `.env` in `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 5. MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Whitelist your IP address: 0.0.0.0/0 (for development)
5. Create a database user
6. Get your connection string and replace `<username>`, `<password>`, and `<cluster.mongodb.net>` in `.env`

### 6. Cloudinary Setup

1. Go to [Cloudinary](https://cloudinary.com/)
2. Create a free account
3. Go to the Dashboard
4. Copy your Cloud Name, API Key, and API Secret
5. Paste them in the `.env` file

### 7. Seed Initial Admin (Optional)

To create an admin account, you can use the register endpoint:

```bash
curl -X POST http://localhost:5000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend:**
```bash
cd backend
npm start
```

## 📡 API Endpoints

### Projects (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all approved projects (with pagination) |
| GET | `/api/projects/:id` | Get single project by ID |
| POST | `/api/projects` | Submit a new project |
| POST | `/api/projects/upload` | Upload project files |
| PUT | `/api/projects/:id/download` | Increment download count |
| GET | `/api/projects/featured` | Get featured projects |
| GET | `/api/projects/latest` | Get latest projects |
| GET | `/api/projects/popular` | Get popular projects |
| GET | `/api/projects/top-downloaded` | Get top downloaded projects |
| GET | `/api/projects/stats` | Get project statistics |

### Categories (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/:slug` | Get category by slug |

### Admin Auth (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/auth/register` | Register admin |
| POST | `/api/admin/auth/login` | Login admin |

### Admin (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/auth/profile` | Get admin profile |
| PUT | `/api/admin/auth/password` | Update password |
| GET | `/api/admin/dashboard` | Get dashboard stats |
| GET | `/api/admin/projects/pending` | Get pending projects |
| GET | `/api/admin/projects/approved` | Get approved projects |
| GET | `/api/admin/projects/rejected` | Get rejected projects |
| PUT | `/api/admin/projects/:id/approve` | Approve project |
| PUT | `/api/admin/projects/:id/reject` | Reject project |
| PUT | `/api/admin/projects/:id` | Edit project |
| DELETE | `/api/admin/projects/:id` | Delete project |
| GET | `/api/admin/analytics` | Get analytics |
| GET | `/api/admin/files` | Manage files |

## 🧪 Testing Guide

### Backend Testing

1. **API Testing** - Use Postman or curl:
```bash
# Start backend
cd backend
npm run dev

# Test projects API
curl http://localhost:5000/api/projects
curl http://localhost:5000/api/projects/stats

# Test admin login
curl -X POST http://localhost:5000/api/admin/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

2. **Submit a test project:**
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Project", "studentName": "Test Student", "enrollmentNumber": "12345", "department": "CSE", "semester": "6th", "academicYear": "2023-24", "guideName": "Dr. Smith", "description": "A test project"}'
```

3. **Check database** - Verify using MongoDB Compass or Atlas UI

### Frontend Testing

1. Start development server:
```bash
cd frontend
npm run dev
```

2. Open [http://localhost:5173](http://localhost:5173)

3. Test pages:
   - `/` - Landing page with hero section
   - `/projects` - Projects listing with filters
   - `/project/:id` - Project detail page
   - `/categories` - Categories listing
   - `/submit` - Project submission form
   - `/admin/login` - Admin login

### Browser Checklist

- [ ] All pages load correctly
- [ ] Dark mode toggle works
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Form validation works
- [ ] File uploads work
- [ ] Search functionality works
- [ ] Pagination works
- [ ] Admin dashboard protected routes work
- [ ] Animations are smooth

## 🚀 Deployment Guide

### Deploy to Render (Backend)

1. Create a [Render](https://render.com) account
2. Click "New" → "Web Service"
3. Connect your repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `NODE_ENV=production`
7. Deploy!

### Deploy to Vercel (Frontend)

1. Create a [Vercel](https://vercel.com) account
2. Click "New Project"
3. Import your repository
4. Set root directory to `frontend`
5. Add environment variable: `VITE_API_BASE_URL=<your-backend-url>/api`
6. Deploy!

### MongoDB Atlas

1. Your MongoDB is already deployed on Atlas (created during setup)
2. Ensure IP `0.0.0.0/0` is whitelisted for production

### Cloudinary

1. Your Cloudinary account is on cloudinary.com
2. Upload presets and folders will be created automatically

## 📝 Project Schema

```javascript
{
  title: String,
  studentName: String,
  enrollmentNumber: String,
  department: { 
    type: String, 
    enum: ['CSE', 'ECE', 'EEE', 'ME', 'CE', 'IT', 'Other'] 
  },
  semester: String,
  academicYear: String,
  guideName: String,
  description: String,
  problemStatement: String,
  objective: String,
  components: String,
  workingPrinciple: String,
  applications: String,
  futureScope: String,
  technologies: [String],
  images: [String],
  circuitDiagram: String,
  pdf: String,
  ppt: String,
  zip: String,
  github: String,
  video: String,
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
  category: { type: ObjectId, ref: 'Category' },
  createdAt: Date,
  updatedAt: Date,
}
```

## 🎨 Theme

- **Modern** & **Minimal** design
- **White background** with **blue accents**
- **Soft shadows** and **rounded cards**
- **Smooth animations** using Framer Motion
- Fully **responsive**
- **Dark mode** support
- **Beautiful typography**

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## ⚖️ License

This project is licensed under the MIT License.

## 📧 Contact

- Email: labvault@college.edu
- GitHub: https://github.com/yourusername/lab-vault

---

**Made with ❤️ by Lab Vault Team**
