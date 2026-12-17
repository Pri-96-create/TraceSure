# TraceSure – Product Traceability & Recall Management System

TraceSure is a MERN Stack web application designed to track products throughout their lifecycle, manage product batches and shipments, generate and scan QR codes, and handle product recalls.

The application includes JWT-based authentication and role-based user creation permissions to support secure system access.

## Live Demo

**Live Website:** https://trace-sure-4kyae9yi5-priya-a3c6.vercel.app/

**Backend API:** https://tracesure-api.onrender.com

## Features

- Dashboard with system statistics
- Product Management
- Batch Management
- Shipment Tracking
- QR Code Generation and Scanning
- Product Recall Management
- JWT-based Login Authentication
- Protected Backend API Routes
- User Management
- Admin-only User Creation
- Settings and System Information

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## User Roles

TraceSure supports three user roles:

| Role | Permissions |
|---|---|
| Admin | View users and create new user accounts |
| Manager | View registered users |
| Staff | View registered users |

Only Admin users can create new accounts. This permission is enforced by backend middleware as well as the frontend interface.

All authenticated users can access the protected application APIs.

## Demo Login Credentials

Use the following credentials to explore the application:

| Field | Demo Account |
|---|---|
| Email | demo@tracesure.com |
| Password | Demo@123 |
| Role | Staff |

**Note:** This is a demonstration account intended for project evaluation.

## Project Structure

```text
TraceSure/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pri-96-create/TraceSure.git
cd TraceSure
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your own MongoDB connection string and a secure random JWT secret.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the application in your browser:

http://localhost:5173

## Main Modules

| Module | Purpose |
|---|---|
| Dashboard | Displays system statistics |
| Products | Manages product information |
| Batches | Tracks manufacturing batches |
| Shipments | Monitors product movement |
| QR Scanner | Generates and scans QR codes |
| Recalls | Manages product recalls |
| Users | Manages system users and roles |
| Settings | Displays application information |

## Authentication and Security

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Protected backend API routes.
- Token verification using authentication middleware.
- Admin-only user creation enforced through backend middleware.
- Passwords are excluded from user-list API responses.
- Environment variables are used for sensitive configuration.

## Database

MongoDB Atlas is used to store product, batch, shipment, recall, and user information.

Mongoose is used for database modelling and interaction.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Products
![Products](screenshots/products.png)

### Batches
![Batches](screenshots/batches.png)

### Shipments
![Shipments](screenshots/shipments.png)

### QR Scanner
![QR Scanner](screenshots/qr-scanner.png)

### Recalls
![Recalls](screenshots/recalls.png)

### Users
![Users](screenshots/users.png)

### Settings
![Settings](screenshots/settings.png)

## CodeZero AI Development Activities

CodeZero AI IDE was used during the development of TraceSure to understand the project architecture, review backend code, improve API validation, and identify potential errors.

### Activity 1: Project Architecture Analysis
- Used CodeZero to analyze the MERN project architecture.
- Reviewed frontend pages, backend API routes, MongoDB models, and data flow.
- Independently verified the route and model files in VS Code.
- Outcome: Gained a clear understanding of the complete application structure.

### Activity 2: Batch Quantity Validation
- Used CodeZero to implement strict batch quantity validation.
- Updated `server/routes/batchRoutes.js`.
- Verified that decimal quantities are rejected through the application.
- Outcome: Only positive integer quantities are accepted by the backend.

### Activity 3: Duplicate Record Handling
- Used CodeZero to implement MongoDB duplicate-key error handling.
- Updated batch and shipment API routes.
- Tested duplicate batch and shipment numbers.
- Outcome: Duplicate records return clear error messages with HTTP 409 status.

### Activity 4: ObjectId and Date Validation
- Used CodeZero to implement explicit MongoDB ObjectId and date validation.
- Updated `server/routes/batchRoutes.js` and `server/routes/shipmentRoutes.js`.
- Tested invalid IDs, missing records, invalid dates, and incorrect date order using Postman.
- Outcome: Invalid requests return appropriate error responses.

### Independent Verification and Testing
- Independently reviewed the generated code changes.
- Tested API validation using Postman.
- Checked backend JavaScript syntax using Node.js.
- Ran the React production build successfully.
- Verified changes using Git and pushed them to GitHub.

### AI Development Experience

CodeZero helped accelerate code analysis, identify validation issues, and implement improvements. The generated changes were reviewed and tested independently before being committed to GitHub.

### CodeZero Development Evidence

#### 1. Project Architecture Analysis
![CodeZero Architecture](screenshots/codezero-architecture.png)

#### 2. Backend Validation Review
![CodeZero Validation Review](screenshots/codezero-validation-review.png)

#### 3. Batch Quantity Validation
![CodeZero Quantity Validation](screenshots/codezero-quantity.png)

#### 4. Duplicate Record Handling
![CodeZero Duplicate Handling](screenshots/codezero-duplicate.png)

#### 5. ObjectId and Date Validation
![CodeZero ObjectId and Date Validation](screenshots/codezero-objectid-date.png)

## Developer

Priyanka M

## Repository

https://github.com/Pri-96-create/TraceSure

## License

This project is developed for educational purposes.
