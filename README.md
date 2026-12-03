
# CRAVE.

### Restaurant & Bar — Lisbon, Portugal

CRAVE is a full-stack restaurant reservation and management platform developed as the final project for the Ironhack Web Development Bootcamp.

The application provides a modern reservation experience for customers and a dedicated management dashboard for restaurant staff.

## Live Demo

https://crave-bar-restaurant.vercel.app

## Backend Repository

https://github.com/isaacveloso10/crave-server

## Features

### Customer Experience

- Browse available reservation times
- Create an account and log in
- Book a table
- Automatic table assignment
- Receive booking confirmation
- View personal reservations
- Edit existing reservations
- Cancel reservations

### Staff Experience

- Role-based staff dashboard
- Daily reservation calendar
- View customer and reservation details
- Edit and cancel reservations
- Permanently delete cancelled reservations
- Create, edit and delete restaurant tables
- Activate and deactivate tables

### General Features

- Responsive design
- JWT authentication
- Protected routes
- Role-based access control
- Loading, error and empty states
- Custom 404 page
- REST API integration

## Technologies

### Frontend

- React
- JavaScript
- Vite
- React Router
- Axios
- Context API
- HTML5
- CSS3
- ESLint

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

### Deployment

- Vercel — Frontend
- Render — Backend
- MongoDB Atlas — Database

## Design

CRAVE features a contemporary, minimalistic visual identity inspired by editorial restaurant and hospitality design.

### Colour Palette

| Colour | Hex |
|--------|-----|
| Burgundy | #701D36 |
| Cream | #F5F1E8 |
| Black | #141414 |
| White | #FFFFFF |

### Typography

- Space Grotesk — Headings
- Inter — Body text

The interface combines bold typography, monochrome photography and a responsive layout.

## Application Routes

| Route | Page | Access |
|-------|------|--------|
| / | Home | Public |
| /signup | Sign Up | Public |
| /login | Login | Public |
| /book-table | Book a Table | Public |
| /my-reservations | My Reservations | Authenticated |
| /reservations/:id | Reservation Details | Owner or staff |
| /reservations/:id/edit | Edit Reservation | Owner or staff |
| /reservations/:id/confirmation | Booking Confirmation | Owner or staff |
| /dashboard | Staff Dashboard | Staff |
| /dashboard/tables | Manage Tables | Staff |
| /dashboard/tables/add | Add Table | Staff |
| /dashboard/tables/:id/edit | Edit Table | Staff |
| * | Not Found | Public |

Booking confirmation requires authentication.

## Installation

Clone the repository:

```bash
git clone https://github.com/isaacveloso10/crave-client.git
cd crave-client
npm install
```

Create a .env file in the root directory:

```env
VITE_API_URL=http://localhost:5005/api
```

Make sure the backend server is running.

Start the development server:

```bash
npm run dev
```

Generate a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Testing

The application was manually tested in development, local production preview and the deployed production environment.

Testing included authentication, reservation management, table management, protected routes, responsive layouts and error handling.

ESLint checks pass with targeted exceptions for selected authentication and data-fetching patterns.

## Author

Isaac Veloso

Junior Full-Stack Developer

Ironhack Web Development Bootcamp — Final Project, 2026

GitHub: https://github.com/isaacveloso10
