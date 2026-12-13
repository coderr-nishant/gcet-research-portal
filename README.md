# GCET Research Equipment & Facilities Portal

A web-based platform designed to simplify the management, discovery, booking, and monitoring of research equipment and facilities at Galgotias College of Engineering and Technology (GCET).

The portal provides a centralized interface for students, researchers, faculty members, and administrators to explore available resources, submit booking requests, manage services, and collaborate on research activities.

## 🌐 Live Demo

**Live Website:** https://gcet-research-portal.vercel.app/

**GitHub Repository:** https://github.com/coderr-nishant/gcet-research-portal

## ✨ Key Features

### 1. User Management
- User registration and login.
- Separate user and admin interfaces.
- User dashboard.
- User management through the admin dashboard.

### 2. Equipment Management
- Browse available research equipment.
- View detailed equipment information.
- Search and explore equipment.
- Equipment verification and management.

### 3. Laboratory Management
- Explore available laboratories.
- View laboratory details and facilities.
- Laboratory verification and management.

### 4. Booking Management
- Submit equipment and facility booking requests.
- Manage booking information.
- View booking details.
- Admin-side booking management.

### 5. Software Management
- Explore available research software.
- View software information.
- Manage software resources through the admin dashboard.

### 6. Document Management
- Browse research-related documents.
- Search and filter documents.
- Organize documents by department and type.

### 7. Service Management
- Submit maintenance and service requests.
- Track service request status.
- Manage service requests through the admin dashboard.

### 8. Research Collaboration
- Access research collaboration features.
- Explore collaboration opportunities.

### 9. Admin Dashboard
- Manage users.
- Manage equipment and laboratories.
- Handle booking requests.
- Manage software resources.
- Verify equipment and laboratory information.
- Monitor service requests.
- Access reports.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| React Router | Client-side navigation |
| Lucide React | Icons |
| Recharts | Data visualization |
| LocalStorage | Client-side data persistence |
| Git & GitHub | Version control |
| Vercel | Deployment and hosting |

## 📁 Project Structure

```text
gcet-research-portal/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── auth/
│   │   └── layout/
│   │
│   ├── context/
│   │
│   ├── data/
│   │
│   ├── pages/
│   │   ├── AdminDashboard/
│   │   ├── Auth/
│   │   ├── Booking/
│   │   ├── Collaboration/
│   │   ├── Documents/
│   │   ├── Equipment/
│   │   ├── Home/
│   │   ├── Laboratories/
│   │   ├── Reports/
│   │   ├── Services/
│   │   ├── Software/
│   │   └── UserDashboard/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/coderr-nishant/gcet-research-portal.git
```

### Step 2: Navigate to the Project Directory

```bash
cd gcet-research-portal
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### Step 5: Create a Production Build

```bash
npm run build
```

## 🚀 Deployment

The project is deployed using Vercel and connected to the GitHub repository.

**Live Application:** https://gcet-research-portal.vercel.app/

The application uses Vercel routing configuration (`vercel.json`) to support React Router navigation and direct access to application routes.

## 💾 Data Storage

The current version uses browser LocalStorage for client-side data persistence.

- User registration information.
- Application session information.
- Booking requests.
- Equipment and laboratory information.
- Service requests and other application data.

Data is stored locally in the browser and is not synchronized across different devices or browsers.

## 🔐 Authentication Note

This project currently implements demo-level frontend authentication.

It is intended for academic demonstration and project evaluation, not for production use with sensitive user information.

A backend authentication system and database can be integrated in future versions.

## 🔮 Future Enhancements

- Backend integration using Node.js and Express.js.
- Database integration using MongoDB or PostgreSQL.
- Secure authentication and role-based authorization.
- Real-time notifications.
- Email notifications for booking updates.
- Advanced analytics and reporting.
- Cloud-based document storage.
- Improved research collaboration features.

## 👨‍💻 Developer

**Nishant Maurya**

B.Tech – Information Technology

Galgotias College of Engineering and Technology

## 📄 License

This project is developed for academic purposes.