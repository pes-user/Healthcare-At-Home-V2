# HealthPoint Booking Platform

A comprehensive platform for patients to book medical services, for providers to manage their schedules, and for administrators to oversee operations and recruitment.

## Features

- **Patient Portal:** Browse providers, book appointments, view and manage bookings, and access AI-powered care advice.
- **Provider Dashboard:** Manage appointments, update booking statuses, and view schedules.
- **Admin Dashboard:** Oversee all bookings, providers, and job applications with management tools.
- **Careers Page:** Submit job applications for medical roles.
- **AI Care Assistant:** Get general health advice powered by Google Gemini AI (requires API key).
- **Responsive UI:** Built with React and Tailwind CSS for modern, mobile-friendly design.
- **Toast Notifications:** User feedback for actions and errors.

## Project Structure

- `App.tsx` - Main app routing and context providers.
- `components/` - UI components, layouts, authentication, booking, and Gemini AI assistant.
- `context/` - React context providers for authentication and toast notifications.
- `hooks/` - Custom hooks for accessing context.
- `pages/` - Main pages (Home, About, Contact, Careers, Providers, Login, Signup, Dashboards).
- `services/` - API and Gemini AI service integrations.
- `types.ts` - TypeScript types and enums for users, bookings, providers, etc.
- `public/` - Static assets (if any).
- `.env.local` - Environment variables (set your `GEMINI_API_KEY` here).
- `vite.config.ts` - Vite configuration with path aliases and env support.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local.example` to `.env.local` (if example exists).
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your-google-gemini-api-key
     ```

3. **Run the development server:**
   ```sh
   npm run dev
   ```

4. **Open in browser:**
   - Visit [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

### Build for Production

```sh
npm run build
```

### Preview Production Build

```sh
npm run preview
```

## Usage

- **Login:** Use one of the demo emails: `patient@test.com`, `doctor@test.com`, `nurse@test.com`, or `admin@test.com`.
- **Sign Up:** Create a new patient account.
- **Book Appointment:** Browse providers and book available slots.
- **Provider/Admin:** Access dashboards for management features.
- **Careers:** Submit job applications for Doctor/Nurse roles.
- **AI Assistant:** Describe symptoms for general advice (requires Gemini API key).

## Screenshots

### Home Page
![Home Page](public/home.png)

### Booking Page
![Booking Page](public/booking.png)

### Provider Dashboard
![Provider Dashboard](public/providerDashboard.png)

### Admin Dashboard
![Admin Dashboard](public/adminDashboard.png)

### Gemini AI Care Assistance
![Gemini AI Care Assistance](public/Gemini_AICareAssistance.png)

## Technologies

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Google Gemini AI](https://ai.google.dev/) (for care assistant)

## Environment Variables

- `GEMINI_API_KEY` - Required for AI Care Assistant features.

## License

This project is for demonstration and educational purposes.
For more details, see the source files in

## Attribution

This project was assisted by [Google Studio AI](https://studio.google.com/), which helped with feature development and bug fixing.

## Project Status

Currently, this project is a frontend UI only.# Healthcare-At-Home-V2
