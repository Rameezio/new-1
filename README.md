# Premium Portfolio Website

A stunning, premium personal portfolio website built with the MERN stack featuring glassmorphism design, golden accents, and smooth animations.

## 🚀 Tech Stack

### Frontend
- **React.js** - JavaScript library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Custom CSS** - Enhanced glassmorphism effects and animations

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Web application framework for Node.js
- **MongoDB** - NoSQL database for data storage
- **Mongoose** - MongoDB object modeling for Node.js

## ✨ Features

### Design & UI
- 🌟 **Glassmorphism UI** - Modern blurred glass effects with transparency
- 🎨 **Golden Theme** - Elegant golden accents on dark navy background
- 📱 **Fully Responsive** - Optimized for all devices and screen sizes
- ✨ **Smooth Animations** - Subtle hover effects and page transitions
- 🎭 **Custom Typography** - Golden serif for names, clean sans-serif for content

### Sections
- 🏠 **Hero Section** - Eye-catching introduction with golden typography
- 👤 **About Me** - Personal information and key strengths
- 💻 **Skills/Tech Stack** - Technical expertise with progress bars
- 💼 **Experience** - Professional journey and achievements
- 🎓 **Education** - Academic background and online learning
- 🏆 **Certificates** - Professional certifications with glassy cards
- 🚀 **Projects** - Portfolio showcase with filtering
- 📧 **Contact Form** - Functional form with backend integration

### Functionality
- 📧 **Contact Form** - Connected to backend API with MongoDB storage
- 🧭 **Smooth Navigation** - Sticky navbar with smooth scrolling
- 🔗 **Social Links** - Integrated social media profiles
- 📊 **Project Filtering** - Filter projects by category
- 🌐 **SEO Optimized** - Semantic HTML and meta tags

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd portfolio-website
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Start the frontend development server:
```bash
npm start
```

### 4. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
portfolio-website/
├── backend/
│   ├── node_modules/
│   ├── index.js              # Main server file
│   ├── package.json
│   └── .env                  # Environment variables
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Hero.js
│   │   │   ├── Navbar.js
│   │   │   ├── About.js
│   │   │   ├── Skills.js
│   │   │   ├── Experience.js
│   │   │   ├── Education.js
│   │   │   ├── Certificates.js
│   │   │   ├── Projects.js
│   │   │   ├── Contact.js
│   │   │   └── Footer.js
│   │   ├── App.js            # Main App component
│   │   ├── index.css         # Global styles
│   │   └── index.js          # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🎨 Customization

### Personal Information
Update the following files with your information:

1. **Hero Section** (`src/components/Hero.js`):
   - Change "Your Name" to your actual name
   - Update the title and description

2. **About Section** (`src/components/About.js`):
   - Update personal details and description
   - Modify location, email, experience

3. **Contact Section** (`src/components/Contact.js`):
   - Update email, phone, and location
   - Add your social media links

4. **Projects** (`src/components/Projects.js`):
   - Replace with your actual projects
   - Update technologies and descriptions

### Styling
- **Colors**: Modify `tailwind.config.js` for color scheme
- **Fonts**: Update font imports in `index.css`
- **Animations**: Enhance animations in `index.css`

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder to your hosting platform

### Backend (Heroku/Railway)
1. Set environment variables in your hosting platform
2. Deploy the backend folder
3. Update the frontend API URL to your deployed backend

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB for the flexible database solution
- All the open-source contributors who made this project possible

---

**Built with ❤️ using React.js, Node.js, and MongoDB**
