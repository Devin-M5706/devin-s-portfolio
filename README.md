# 3D Portfolio Website

A modern, interactive 3D portfolio website built with React, Three.js, and GSAP. Features animated 3D models, smooth scroll interactions, and a fully responsive design.

## Tech Stack

- **React 19** - UI framework
- **Three.js / React Three Fiber** - 3D graphics and models
- **GSAP** - Animations and scroll triggers
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **EmailJS** - Contact form functionality

## Features

- Animated 3D models with realistic lighting
- Smooth scroll-triggered animations
- Responsive design for all devices
- Interactive tech stack showcase
- Contact form with EmailJS integration
- Modern UI with micro-interactions

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 3d-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:5173` to view the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # Reusable React components
├── sections/       # Page sections (Hero, Contact, etc.)
├── constants/      # Configuration and data
└── main.jsx        # Application entry point
```

## License

MIT

## Author

Devin Myers - Computer Engineering Student at Penn State
