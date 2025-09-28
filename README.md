# Blog Posting Platform 📝

A full-featured blog posting platform built with React, Vite, and Appwrite backend. This application allows users to create, edit, and manage blog posts with a modern, responsive interface.

## ✨ Features

- **User Authentication**: Secure signup and login system with Appwrite
- **Create & Edit Posts**: Rich text editor powered by TinyMCE
- **Post Management**: View, edit, and delete your blog posts
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **State Management**: Redux Toolkit for efficient state handling
- **File Upload**: Image upload functionality for blog posts
- **Protected Routes**: Authentication-based route protection
- **Modern UI Components**: Reusable components with clean design

## 🚀 Tech Stack

### Frontend
- **React** - UI library for building user interfaces
- **Vite** - Fast build tool and development server
- **Redux Toolkit** - State management solution
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling and validation

### Backend & Services
- **Appwrite** - Backend-as-a-Service for authentication, database, and storage
- **TinyMCE** - Rich text editor for blog content

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing with Autoprefixer
- **HTML React Parser** - Parse HTML strings to React elements

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- Appwrite account and project setup

## ⚙️ Environment Setup

1. Create a `.env` file in the root directory with the following variables:

```env
VITE_APPWRITE_URL=your_appwrite_endpoint
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id
```

2. Set up your Appwrite project:
   - Create a new project in Appwrite console
   - Create a database and collection for blog posts
   - Create a storage bucket for images
   - Configure authentication settings

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/tusharharsan/Blog-Posting-Platform-.git
cd Blog-Posting-Platform-
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📱 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AuthLayout.jsx   # Authentication layout wrapper
│   ├── Button.jsx       # Custom button component
│   ├── Input.jsx        # Form input component
│   ├── Login.jsx        # Login form component
│   ├── Signup.jsx       # Signup form component
│   ├── PostCard.jsx     # Blog post card component
│   ├── RTE.jsx          # Rich text editor component
│   ├── Select.jsx       # Custom select component
│   └── ...
├── Pages/               # Page components
│   ├── Home.jsx         # Homepage
│   ├── Login.jsx        # Login page
│   ├── Signup.jsx       # Signup page
│   ├── AddPost.jsx      # Create new post page
│   ├── EditPost.jsx     # Edit existing post page
│   ├── AllPost.jsx      # View all posts page
│   └── Post.jsx         # Individual post view page
├── Store/               # Redux store configuration
│   ├── store.js         # Main store setup
│   └── authSlice.js     # Authentication slice
├── AppWrite/            # Appwrite service configurations
│   ├── auth.js          # Authentication service
│   └── config.js        # Database and storage service
└── conf/                # Configuration files
    └── conf.js          # Environment variables config
```

## 🔧 Key Features Implementation

### Authentication System
- User registration and login with Appwrite
- Protected routes with authentication checks
- Persistent user sessions
- Logout functionality

### Blog Post Management
- Create new posts with rich text content
- Edit existing posts
- Delete posts (author permissions)
- Image upload and management
- Post categorization and metadata

### Rich Text Editor
- TinyMCE integration for content creation
- Image insertion and formatting
- HTML content parsing and display
- Responsive editor interface

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time form validation with React Hook Form
- **Modern Animations**: Smooth transitions and hover effects

## 🚀 Deployment

The project is configured for easy deployment on platforms like:
- Vercel
- Netlify
- GitHub Pages

Build the project for production:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Tushar Harsan**
- GitHub: [@tusharharsan](https://github.com/tusharharsan)

## 🙏 Acknowledgments

- React team for the amazing framework
- Appwrite team for the excellent BaaS solution
- TinyMCE for the rich text editor
- Tailwind CSS for the utility-first styling approach

---

⭐ Don't forget to star this repository if you found it helpful!
