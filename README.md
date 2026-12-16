# TraceSure – Product Traceability & Recall Management System

TraceSure is a MERN Stack web application designed to track products throughout their lifecycle, manage product batches and shipments, generate QR codes, and handle product recalls.

## Features

- Dashboard with live statistics
- Product Management
- Batch Management
- Shipment Tracking
- QR Code Generation and Scanning
- Product Recall Management
- User Management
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

## Project Structure

```text
TraceSure/
├── client/
│   ├── src/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   └── server.js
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

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the application at:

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
| Users | Manages system users |
| Settings | Displays application information |

## Database

MongoDB Atlas is used to store product, batch, shipment, recall, and user information.

## Developer

Priyanka M

## Repository

https://github.com/Pri-96-create/TraceSure

## License

This project is developed for educational purposes.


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