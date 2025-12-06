
# <img src="https://github.com/ManavMehta-Official/SkyClub/blob/main/logo.svg" width="25" title="logo"> SkyClub

> A modern React-based flight search platform for discovering affordable flight deals across India and internationally.

[<kbd> <br> Visit SkyClub <br> </kbd>](https://skyclubindia.netlify.app)

## 👥 Development Team

**Developer:** Sharanya  
**UI/UX Designer:** Srihita Saroj

---

## 🚀 Technology Stack

### Frontend Framework & Build Tools
- **React 18.2.0** - Modern component-based UI library
- **Vite 5.0.0** - Lightning-fast build tool and dev server

### UI Components & Styling
- **Material-UI (MUI) v5.14.18** - Comprehensive component library
  - @mui/material - Core UI components
  - @mui/icons-material - Material Design icons
  - @mui/x-date-pickers - Date picker components
  - @emotion/react & @emotion/styled - CSS-in-JS styling
- **Tailwind CSS v4.1.17** - Utility-first CSS framework
  - @tailwindcss/postcss - PostCSS integration
  - autoprefixer - Vendor prefix automation

### Backend & API
- **Express.js v5.2.1** - Node.js web application framework
- **CORS v2.8.5** - Cross-origin resource sharing middleware
- **Skyscanner API** - Flight search and pricing data

### Routing & State
- **React Router DOM v6.19.0** - Client-side routing and navigation

### HTTP Client & Utilities
- **Axios v1.6.2** - Promise-based HTTP client
- **Day.js v1.11.10** - Lightweight date manipulation library
- **PropTypes** - Runtime type checking for React props

### Development Tools
- **ESLint v8.53.0** - Code linting and quality assurance
- **Vite Plugin React** - Fast refresh and HMR

---

## ✨ Key Features

### Current Features (v1.1.0)
- ✅ International flight route support
- ✅ Modern, responsive UI/UX design
- ✅ Optimized mobile and tablet experience
- ✅ Direct and layover flight options
- ✅ Recommended flight labels
- ✅ Flight quality indicators
- ✅ Smart calendar (prevents past date selection)
- ✅ Real-time flight search via Skyscanner API
- ✅ Autocomplete airport selection
- ✅ Detailed flight information modals

### Upcoming Features
- 🔜 Flight price tracking over time
- 🔜 Cheapest deal notifications
- 🔜 Display up to 2000 flight deals
- 🔜 Multi-city flight search
- 🔜 User preference saving

---

## 🏗️ Project Architecture

### Component Structure
```
src/
├── components/          # Reusable React components
│   ├── Navbar/         # Navigation bar
│   ├── Footer/         # Footer component
│   ├── SearchContainers/ # Flight search UI
│   ├── FlightDeal/     # Flight deal cards
│   ├── Mobile/         # Mobile-optimized components
│   └── ...
├── routes/             # Page-level components
│   ├── home.jsx        # Landing page
│   ├── flights.jsx     # Flight search page
│   └── ...
├── data/               # Airport data and configurations
├── functions/          # Utility functions
└── assets/             # Images, SVGs, and media
```

### Backend API
- **Port:** 3001
- **Endpoints:**
  - `/api/health` - Server health check
  - `/api/flights` - Flight search endpoint

---

## 🎯 Core Functionality

### 1. Flight Search Engine
- **Airport Selection:** Autocomplete with 2000+ airports worldwide
- **Date Selection:** Calendar picker with validation
- **Passenger Count:** Flexible passenger options
- **Search Validation:** Real-time input validation

### 2. Results Display
- **Flight Cards:** Detailed flight information cards
- **Filtering:** Direct vs. layover flights
- **Sorting:** Price, duration, and quality
- **Modals:** Detailed flight information on click

### 3. Responsive Design
- **Mobile-First:** Optimized for all screen sizes
- **Breakpoints:** 
  - xs: < 600px (Mobile)
  - md: ≥ 900px (Desktop)
- **Touch-Optimized:** Mobile gesture support

### 4. API Integration
- **Skyscanner Backend:** Real-time flight data
- **Axios Client:** Efficient HTTP requests
- **Error Handling:** Graceful error states

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/sharanyeah/SkyClub.git

# Navigate to project directory
cd SkyClub

# Install dependencies
npm install

# Start development server
npm run dev

# Start backend server (in separate terminal)
node server.js
```

### Environment Variables
Create a `.env` file based on `.env.example`:
```
VITE_API_URL=http://localhost:3001
SKYSCANNER_API_KEY=your_api_key_here
```

---

## 🚀 Available Scripts

- `npm run dev` - Start Vite development server (port 5000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `node server.js` - Start Express backend (port 3001)

---

## 📱 Pages & Routes

- `/` - Home page with hero section and features
- `/flights` - Flight search and results page
- `/github` - Redirects to GitHub repository

---

## 🎨 Design System

### Colors
- **Primary (Indigo):** #4669dc
- **Faded Indigo:** #d9e4fc
- **Dark:** #1a1c1e
- **Text:** #FEFFFF
- **Gray:** #3e3e3e
- **Green:** #19a096

### Typography
- **Font Family:** Montserrat (Google Fonts)
- **Font Weights:** 100-900

---

## 📄 Version History

### v1.1.0 (December 20, 2023)
- Added international routes
- New UI/UX design
- Improved mobile experience
- Direct and layover flight support
- Recommended and quality labels
- Fixed calendar past dates bug

### v1.0.0 (November 11, 2023)
- Initial release
- Domestic India flight search
- Basic search functionality
- Material-UI integration

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open-source and available under the MIT License.

---

## 🔗 Links

- **Live Website:** [skyclubindia.netlify.app](https://skyclubindia.netlify.app)
- **GitHub Repository:** [sharanyeah](https://github.com/sharanyeah)
- **Developer:** Sharanya

---

## 📧 Contact

For queries, suggestions, or support, please reach out through the GitHub repository.

---

**SkyClub** - Making air travel in India cheaper, faster, and more reliable. ✈️
