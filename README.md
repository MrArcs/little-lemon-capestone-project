# Little Lemon Restaurant - Table Booking System

A modern, responsive web application for Little Lemon restaurant that allows customers to browse the menu, read blog posts, and make table reservations. Built with React, Vite, Tailwind CSS, and shadcn/ui components.

## Features

- 🎨 **Modern UI/UX**: Clean, professional design matching the Little Lemon brand
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- ♿ **Accessible**: Built with accessibility in mind (ARIA labels, semantic HTML, keyboard navigation)
- 📅 **Table Booking System**: Complete reservation form with validation
- 🍽️ **Menu Display**: Showcase of restaurant menu items with ratings
- 📝 **Blog Section**: Community blog posts
- ✅ **Form Validation**: Comprehensive validation using Formik and Yup
- 🎯 **Error Handling**: Meaningful error messages and edge case handling

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Formik** - Form state management
- **Yup** - Schema validation
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm** package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd little-lemon-capestone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm test` - Run unit tests
- `npm test:watch` - Run tests in watch mode

## Project Structure

```
little-lemon-capestone/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # shadcn/ui components
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── BookingForm.jsx
│   │   ├── BookingDialog.jsx
│   │   └── ...
│   ├── context/         # React Context providers
│   │   ├── alertContext.jsx
│   │   └── bookingContext.jsx
│   ├── hooks/           # Custom React hooks
│   │   └── useSubmit.js
│   ├── lib/             # Utility functions
│   │   └── utils.js
│   ├── __tests__/       # Unit tests
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── components.json      # shadcn/ui configuration
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Key Components

### BookingForm
The main reservation form component that handles table bookings. Features:
- Date and time selection
- Guest count validation (1-10 guests)
- Contact information collection
- Special requests handling
- Real-time form validation
- Error message display

### BookingDialog
Modal dialog wrapper for the booking form, accessible via "Reserve Table" buttons throughout the site.

### Alert
Global alert system for displaying success and error messages to users.

## Form Validation

The booking form includes comprehensive validation:

- **Name**: Required field
- **Email**: Required, must be valid email format
- **Date**: Required, must be today or future date (max 30 days ahead)
- **Time**: Required, must select from available time slots (5PM-11PM)
- **Guests**: Required, must be between 1 and 10
- **Phone**: Optional field
- **Special Requests**: Optional field

## Accessibility Features

- Semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels and roles where appropriate
- Keyboard navigation support
- Focus management in modals
- Alt text for images
- Proper form labels and error associations
- Screen reader friendly

## Testing

Run the test suite with:
```bash
npm test
```

Tests are located in `src/__tests__/` directory and cover:
- Component rendering
- Form validation
- User interactions
- Edge cases

## Building for Production

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the production build**
   ```bash
   npm run preview
   ```

The production build will be in the `dist/` directory, ready to be deployed to any static hosting service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is part of a course assignment.

## Contact

For questions or issues, please open an issue in the repository.

---

**Note**: This is a capstone project for a React course. The booking form uses a simulated API that randomly returns success or error responses for demonstration purposes.
