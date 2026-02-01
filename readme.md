# 🚗 Vehicle Booking System

A vehicle booking platform where users can create profiles, book vehicles, cancel bookings, and admins can manage vehicle details and process returns.

#### URL: https://vehicle-rental-system-blush.vercel.app/

# ✨ Features

- Authentication & Authorization (JWT-based)
- Update User Profile
- Create & Manage Vehicle Information (Admin)
- Create, Cancel & Manage Bookings
- Admin Return Processing

# 🛠️ Technology Stack

- Server: Node.js, Express.js
- Authentication: JSON Web Tokens (JWT)
- Database: PostgreSQL

# 📦 Setup & Usage Instructions

```
git clone https://github.com/sm-sarwar/Vehicle-Rental-System.git
cd Vehicle-Rental-System
npm install

```


#### Start the Server

```
npm run dev
```

#### Production build

```
npm run build
npm start
```

### API Usage

```
http://localhost:5000/api/v1
```

## Core modules

```
/auth → signup, signin
/users → profile update
/vehicles → create/update/delete vehicles
/bookings → create/cancel/return bookings
```
