# Subscription Control Management System – Backend

## About
This project is a backend REST API for managing   subscription plans and user subscriptions.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features
- User registration and login
- Secure password hashing
- JWT-based authentication
- Role-based access (USER and ADMIN)
- Create and view subscription plans
- Update and deactivate plans
- Subscribe to a plan
- Prevent duplicate active subscriptions
- View personal subscriptions
- Admin access to all subscriptions

## API Endpoints

### Authentication
| Method | Endpoint |
|---|---|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |

### Plans
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/plans` | Public |
| POST | `/api/plans` | Admin |
| PUT | `/api/plans/:id` | Admin |
| PATCH | `/api/plans/:id/deactivate` | Admin |

### Subscriptions
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/subscriptions` | User |
| GET | `/api/subscriptions/my` | User |
| GET | `/api/subscriptions/all` | Admin |

## Run Locally

1. Clone this repository.
2. Open the project folder in the terminal.
3. Install dependencies:

   `npm install`

4. Create a `.env` file in the backend folder with:

   `PORT=5000`

   `MONGO_URI=your_mongodb_connection_string`

   `JWT_SECRET=your_secret_key`

5. Start the server:

   `npm run dev`

The backend runs on `http://localhost:5000`.

## Database Models
- User
- Plan
- Subscription
