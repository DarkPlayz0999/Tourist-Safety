# Tourist Safety System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.4.5-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.3-06B6D4.svg)](https://tailwindcss.com/)

> A comprehensive tourist safety management system with real-time monitoring, emergency response, and administrative controls.

## 🌟 Features

### 🧭 Tourist Interface
- **Real-time GPS Tracking** with location services
- **Dynamic Safety Scoring** based on location and conditions  
- **Emergency Panic Button** with instant alert system
- **Quick Actions Panel** for common safety needs
- **Professional UI** with glass morphism design
- **Offline Capabilities** for areas with poor connectivity

### 🛡️ Admin Dashboard
- **Multi-tab Management Interface** (Overview, Monitoring, Analytics, Users)
- **Role-based Access Control** (Admin, Operator, Supervisor)
- **Real-time Tourist Monitoring** with live status updates
- **User Management System** with full CRUD operations
- **Advanced Safety Analytics** with predictive insights
- **Emergency Response Coordination** tools

### 🔒 Security & Authentication
- **JWT-based Authentication** with secure token handling
- **Protected Routes** with proper authorization
- **Role-based Permissions** for different admin levels
- **Session Management** with automatic logout

### 📊 Advanced Features
- **AI-powered Risk Assessment** with predictive analytics
- **Weather Integration** for location-based safety alerts
- **Real-time Notification System** for emergencies
- **Comprehensive Analytics Dashboard** with business intelligence
- **Export Capabilities** for reports and data analysis

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/tourist-safety-system.git
   cd tourist-safety-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
tourist-safety-system/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── AdminDashboard.tsx       # Main admin interface
│   │   ├── TouristApp.tsx           # Tourist interface
│   │   ├── UserManagement.tsx       # User CRUD operations
│   │   ├── AdvancedSafetyMonitoring.tsx  # AI monitoring
│   │   ├── AnalyticsDashboard.tsx   # Business intelligence
│   │   └── ...
│   ├── contexts/           # React context providers
│   │   └── AuthContext.tsx          # Authentication state
│   ├── routes/             # Routing configuration
│   │   ├── AppRoutes.tsx            # Main app routes
│   │   ├── AdminRoutes.tsx          # Admin-specific routes
│   │   ├── TouristRoutes.tsx        # Tourist-specific routes
│   │   ├── config.ts                # Route configuration
│   │   └── constants.ts             # Route constants
│   ├── utils/              # Utility functions
│   │   └── cn.ts                    # Class name utilities
│   ├── App.tsx             # Main app component
│   └── main.tsx            # App entry point
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # TailwindCSS configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001
VITE_JWT_SECRET=your-jwt-secret-key

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_AI_MONITORING=true

# External Services
VITE_WEATHER_API_KEY=your-weather-api-key
VITE_MAPS_API_KEY=your-maps-api-key
```

### Admin Credentials

Default admin login:
- **Username**: `admin`
- **Password**: `admin123`

*⚠️ Change default credentials in production!*

## 🎯 Usage

### For Tourists

1. **Access the Application**: Navigate to the homepage
2. **Enable Location Services**: Allow GPS access for safety features
3. **Monitor Safety Score**: View real-time safety rating for your location
4. **Emergency Features**: Use panic button or quick actions as needed
5. **Stay Connected**: Keep the app open for continuous monitoring

### For Administrators

1. **Login**: Use admin credentials to access dashboard
2. **Monitor Tourists**: View real-time status of all active tourists
3. **Manage Users**: Add, edit, or remove tourist accounts
4. **View Analytics**: Access comprehensive safety and usage reports
5. **Respond to Emergencies**: Coordinate response to safety alerts

## 🧪 Development

### Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Run ESLint
npm run lint:fix        # Fix ESLint issues
npm run format          # Format code with Prettier
npm run format:check    # Check code formatting
npm run type-check      # Run TypeScript checks
```

### Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 4 for fast development and building
- **Styling**: TailwindCSS 3 with custom components
- **Routing**: React Router 6 with protected routes
- **Icons**: Lucide React for consistent iconography
- **State Management**: React Context API
- **Authentication**: JWT-based with role management

### Code Style

- **TypeScript**: Strict configuration with full type safety
- **ESLint**: Extended configuration for React and TypeScript
- **Prettier**: Consistent code formatting
- **Conventional Commits**: Structured commit messages

## 📱 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

Mobile browsers are fully supported with responsive design.

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

### Docker

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

### Traditional Hosting

1. Run `npm run build`
2. Upload contents of `dist/` to your web server
3. Configure server for SPA routing

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔒 Security

For security concerns, please email [security@yourdomain.com](mailto:security@yourdomain.com). See our [Security Policy](SECURITY.md) for details.

## 📞 Support

- **Documentation**: Check our [Admin Guide](ADMIN_GUIDE.md)
- **Issues**: [GitHub Issues](https://github.com/yourusername/tourist-safety-system/issues)
- **Email**: [support@yourdomain.com](mailto:support@yourdomain.com)
- **Discord**: [Join our community](https://discord.gg/yourinvite)

## 🗺️ Roadmap

See our [Features Roadmap](FEATURES_ROADMAP.md) for planned features and improvements.

## 🏆 Acknowledgments

- React team for the amazing framework
- Vite for blazing fast development experience
- TailwindCSS for the utility-first CSS framework
- Lucide for beautiful icons
- All contributors who help improve this project

---

<div align="center">

**Made with ❤️ for tourist safety**

[⭐ Star this repo](https://github.com/yourusername/tourist-safety-system) • [🐛 Report Bug](https://github.com/yourusername/tourist-safety-system/issues) • [✨ Request Feature](https://github.com/yourusername/tourist-safety-system/issues)

</div>