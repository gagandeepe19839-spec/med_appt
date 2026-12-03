# StayHealthy

StayHealthy is a healthcare web application that helps users register and log in, search for doctors, book and cancel appointments, submit reviews, manage profile details, and view health/prescription reports.

## Features

- **User Authentication:** Register new accounts and log in securely (`Sign_Up.jsx`, `Login.jsx`, and `Navbar.jsx` session/logout handling).
- **Doctor Search & Appointments:** Search for doctors (`FindDoctorSearch.jsx`), book appointments (`AppointmentForm.jsx` and `AppointmentFormIC.jsx`), and cancel appointments (`DoctorCard.jsx`).
- **Reviews & Notifications:** Submit feedback (`GiveReviews.jsx`) and view application-wide notifications (`App.jsx`).
- **Profile & Reports:** View and edit user profile details (`ProfileCard.jsx`) and access patient report documents (`patient_report.pdf`).

## Project Structure

- `index.html` — Entry HTML page with SEO metadata
- `src/App.jsx` — Root component with global notification integration
- `src/components/Navbar.jsx` — Navigation bar and logout logic
- `src/components/Sign_Up.jsx` — User registration form and API call
- `src/components/Login.jsx` — User login form and authentication API call
- `src/components/FindDoctorSearch.jsx` — Doctor search functionality
- `src/components/AppointmentForm.jsx` — Appointment booking form (Name, Phone Number, Date, Time)
- `src/components/AppointmentFormIC.jsx` — Instant consultation form (Name, Phone Number)
- `src/components/DoctorCard.jsx` — Doctor details and appointment cancellation
- `src/components/GiveReviews.jsx` — Review form and post-submission state handling
- `src/components/ProfileCard.jsx` — Profile card display and edit form

## Setup Instructions

### 1. Clone the Repository
```bash
git clone [https://github.com/gagandeepe19839-spec/StayHealthy.git](https://github.com/gagandeepe19839-spec/StayHealthy.git)
cd StayHealthy
