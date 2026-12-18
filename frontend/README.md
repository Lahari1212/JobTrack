
# JobTrack – Job Application Tracker

JobTrack is a full-stack web application developed using the MERN stack to help job seekers organize, manage, and track their job applications through a centralized career workspace.

This project was developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.

## Problem Statement

Job seekers often apply to multiple companies and struggle to keep track of application statuses, interview schedules, job details, and important notes. Managing this information through spreadsheets or scattered documents can be inefficient.

JobTrack addresses this problem by providing a centralized, secure, and user-friendly platform for managing job applications and monitoring career progress.

## Project Objectives

- Develop a functional full-stack application using the MERN stack.
- Provide a centralized platform for tracking job applications.
- Implement secure user authentication and personalized data management.
- Develop structured REST APIs and integrate MongoDB.
- Follow maintainable coding practices and modular architecture.
- Test and validate major application workflows.
- Explore AI-assisted development using the Code0 VS Code extension.

## Features

- User registration and login
- JWT-based authentication using HTTP-only cookies
- Personalized dashboard with application statistics
- Create, view, update, and delete job applications
- Search applications by company or job position
- Filter applications by status
- Sort job applications
- Track application dates, locations, salaries, job links, and notes
- User-specific application management
- Protected frontend and backend routes
- Input validation and error handling
- Responsive and professional user interface
- Secure logout functionality

## Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Development Tools

- Visual Studio Code
- Code0 VS Code Extension
- Git
- GitHub
- PowerShell
- npm

## Application Architecture

JobTrack follows a modular client-server architecture that separates the frontend, backend, and database layers.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B <-->|Axios and REST APIs| C[Node.js and Express.js]
    C --> D[Authentication Middleware]
    D --> E[Controllers and Business Logic]
    E <--> F[Mongoose Models]
    F <--> G[(MongoDB Atlas)]
```

### Frontend Layer

The React frontend handles user interaction, authentication forms, dashboard visualization, application management, and navigation. Axios is used to communicate with the backend APIs.

### Backend Layer

Node.js and Express.js handle API requests, authentication, authorization, input validation, business logic, and error responses.

### Database Layer

MongoDB Atlas stores user accounts and job application records. Mongoose provides schema definitions, validation, and database operations.

### Authentication Flow

1. The user registers or logs in.
2. The backend validates the submitted credentials.
3. Passwords are securely hashed using bcryptjs during registration.
4. A JWT is generated after successful authentication.
5. The JWT is stored in an HTTP-only cookie.
6. Authentication middleware verifies the token for protected API requests.
7. Job application operations are associated with the authenticated user.
8. Logging out clears the authentication cookie.

## User Workflow

1. Register a new account or log in to an existing account.
2. Access the personalized dashboard.
3. Create a new job application by entering the required details.
4. View all saved job applications.
5. Search, filter, or sort applications.
6. Update application details and statuses as required.
7. Delete applications that are no longer needed.
8. Monitor application statistics through the dashboard.
9. Securely log out of the application.

## Application Statuses

- Applied
- Interviewing
- Offer
- Rejected
- Accepted
- Withdrawn

## Project Structure

```text
JobTrack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── package-lock.json
├── screenshots/
│   ├── login Page.png
│   ├── Register page.png
│   ├── Dashboard Page.png
│   ├── My applications.png
│   ├── Add Application.png
│   ├── Edit Application.png
│   └── Filtering.png
└── README.md
```

## Installation and Setup

### Prerequisites

Ensure that the following are installed or available:

- Node.js compatible with the project's Vite version
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code (recommended)

### 1. Clone the Repository

Clone this repository using the GitHub repository URL and open the JobTrack directory.

```bash
git clone <repository-url>
cd JobTrack
```

Replace `<repository-url>` with the actual GitHub repository URL.

### 2. MongoDB Configuration

1. Create a MongoDB Atlas account.
2. Create a MongoDB cluster.
3. Create a database user with appropriate permissions.
4. Configure network access for your IP address.
5. Obtain the MongoDB connection string.
6. Use the connection string in the backend environment configuration.

### 3. Backend Setup

Open a terminal from the project root:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own MongoDB connection string and a securely generated JWT secret.

Start the backend server:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

Health-check endpoint:

http://localhost:5000/api/health

### 4. Frontend Setup

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

Open the frontend URL in your browser to access the application.

Both the frontend and backend servers must be running simultaneously.

## API Endpoints

### General

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend server health |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| POST | /api/auth/logout | Log out a user |
| GET | /api/auth/me | Retrieve authenticated user details |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/jobs | Retrieve job applications |
| POST | /api/jobs | Create a job application |
| GET | /api/jobs/:id | Retrieve a specific application |
| PUT | /api/jobs/:id | Update a job application |
| DELETE | /api/jobs/:id | Delete a job application |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/dashboard/stats | Retrieve application statistics |

Job application and dashboard endpoints require authentication.

## Database Design

The application uses two primary MongoDB collections.

### Users

Stores user account information, including:

- User name
- Email address
- Hashed password

### Job Applications

Stores job application information, including:

- Associated user
- Company name
- Job position
- Application status
- Application date
- Job location
- Salary information
- Job link
- Additional notes

The relationship between users and job applications enables personalized application management.

## Validation and Error Handling

The application incorporates validation and error handling to improve reliability and usability.

- Required field validation
- User authentication validation
- Invalid login credential handling
- Unauthorized request handling
- Database operation error handling
- API response handling
- Frontend error feedback

## Security

- Password hashing using bcryptjs
- JWT-based authentication
- HTTP-only authentication cookies
- Protected API routes
- User-specific data access
- Environment-based credential management
- Separation of application code and sensitive configuration

Sensitive information such as MongoDB credentials and JWT secrets must not be committed to GitHub. The `.env.example` file provides configuration placeholders without exposing actual credentials.

## Code Quality and Maintainability

The project follows a modular architecture to improve readability, maintainability, and separation of responsibilities.

- Separate frontend and backend directories
- Reusable React components
- Dedicated API configuration
- Centralized authentication context
- Separate routes, controllers, models, and middleware
- Consistent naming conventions
- Environment-based configuration
- Structured REST API endpoints

This organization makes the application easier to understand, debug, maintain, and extend.

## Testing and Debugging

The application was tested using PowerShell API requests and manual browser-based testing.

### Functional Testing

| Test Case | Expected Result | Status |
|---|---|---|
| Backend health check | Server responds successfully | Passed |
| User registration | New user account is created | Passed |
| User login | User is authenticated | Passed |
| Protected API access | Unauthorized requests are rejected | Passed |
| Create application | New application is saved | Passed |
| View applications | Saved applications are displayed | Passed |
| Update application | Application details are updated | Passed |
| Delete application | Application is removed | Passed |
| Search applications | Matching applications are displayed | Passed |
| Filter applications | Applications are filtered by status | Passed |
| Sort applications | Applications are sorted | Passed |
| Dashboard statistics | Application statistics are displayed | Passed |
| Database operations | Application data is stored and retrieved | Passed |
| User logout | Authentication session is cleared | Passed |
| Production build | Frontend builds successfully | Passed |

### Debugging and Issues Resolved

#### 1. MongoDB Connection Issue

The application initially encountered MongoDB connectivity and DNS resolution issues.

The issue was investigated by reviewing the connection configuration, database access settings, and DNS resolution behavior.

The backend was successfully connected to MongoDB Atlas after resolving the configuration issues.

#### 2. Project Folder Organization

Frontend and backend files were reviewed and organized into their respective directories.

This improved project maintainability and ensured that each application layer could run independently.

#### 3. Backend Connectivity

During frontend testing, backend availability was checked when authentication requests could not be completed.

Running both development servers and verifying the API configuration resolved the connectivity issue.

#### 4. Production Build Verification

The frontend production build was generated successfully using the Vite build command.

This confirmed that the frontend could be compiled without build errors.

## AI Development Experience – Code0

As part of the Frigga Cloud technical assessment, the Code0 VS Code extension was explored and used during the development of JobTrack.

Code0 was used to assist with understanding the application, planning its architecture, and initial development activities.

### Development Activities

#### Activity 1: Application Understanding

**Objective:** Understand the project requirements and determine the core application functionality.

**Code0 Assistance:** Used the extension to explore the project requirements and initial project structure.

**Independent Verification:** Reviewed the project directories and identified the required frontend, backend, and database components.

**Outcome:** Established a clearer understanding of the application's scope and development requirements.

#### Activity 2: Architecture Planning

**Objective:** Establish a maintainable full-stack application structure.

**Code0 Assistance:** Used the extension during initial architecture planning and exploration of the MERN application structure.

**Independent Verification:** Reviewed the proposed separation of frontend components, backend routes, controllers, middleware, and database models.

**Outcome:** Established a modular project architecture suitable for maintaining and extending the application.

#### Activity 3: Initial Backend Development

**Objective:** Establish the backend foundation required for API development and database integration.

**Code0 Assistance:** Used the extension during the initial backend development process.

**Independent Verification:** Independently started the backend server, verified the health-check endpoint, checked MongoDB connectivity, and tested API functionality.

**Outcome:** Established and validated a working backend foundation.

### Challenges Encountered While Using Code0

During development, the Code0 extension encountered authentication and AI provider availability issues.

After switching to the OpenRouter provider, the free usage limit was reached.

The remaining implementation was completed using additional AI assistance, manual configuration, debugging, and functional testing.

### Independent Understanding and Verification

AI-assisted suggestions were reviewed against the project requirements. Application behavior was verified through API requests, database connectivity checks, browser-based testing, and production build verification.

The development process helped improve understanding of:

- MERN stack architecture
- REST API development
- JWT-based authentication
- MongoDB integration
- React component organization
- Frontend and backend communication
- Error handling and debugging
- Environment variable management
- AI-assisted software development

## Application Screenshots

### Login Page

![Login Page](screenshots/login%20Page.png)

### Registration Page

![Registration Page](screenshots/Register%20page.png)

### Dashboard

![Dashboard](screenshots/Dashboard%20Page.png)

### My Applications

![My Applications](screenshots/My%20applications.png)

### Add Application

![Add Application](screenshots/Add%20Application.png)

### Edit Application

![Edit Application](screenshots/Edit%20Application.png)

### Search and Filtering

![Search and Filtering](screenshots/Filtering.png)

## Production Build

To generate a production build of the frontend, run the following commands from the project root:

```bash
cd frontend
npm run build
```

The generated production files are available in the `frontend/dist` directory.

The frontend production build was successfully verified during development.

## Known Limitations

- Automated unit and integration tests have not yet been implemented.
- Comprehensive cross-user authorization testing remains pending.
- Password reset functionality is not currently available.
- Interview reminders and email notifications are not implemented.
- Application pagination is not currently supported.
- Additional security hardening is required before public production deployment.
- The application has been developed and tested in a local development environment.

## Future Enhancements

- Interview reminders and scheduling
- Advanced application analytics and visualizations
- Resume and document management
- Email notifications
- CSV export
- Password recovery functionality
- Application pagination
- Automated unit and integration testing
- Cloud deployment

## Author

**Nukala Lahari**

Developed as part of the Software Developer Intern Technical Assessment for Frigga Cloud Labs.

## Conclusion

JobTrack provides a centralized platform for managing job applications, monitoring application progress, and organizing career opportunities.

The project demonstrates practical full-stack development using the MERN stack, REST API implementation, authentication, database integration, modular architecture, functional testing, debugging, and AI-assisted software development.

The application was developed with a focus on usability, maintainability, and independent verification of its core functionality.
