# Environment Variables Setup

This document explains how to set up the required environment variables for the StudyNotion application.

## Server Environment Variables

1. Copy the server environment template:
   ```bash
   cp server/env.template server/.env
   ```

2. Fill in the following variables in `server/.env`:

### Database Configuration
- `MONGODB_URL`: Your MongoDB connection string
  - Local: `mongodb://localhost:27017/studynotion`
  - Cloud: `mongodb+srv://username:password@cluster.mongodb.net/studynotion`

### Server Configuration
- `PORT`: Server port (default: 4000)
- `JWT_SECRET`: A secure random string for JWT token signing

### Cloudinary Configuration (for image uploads)
- `CLOUD_NAME`: Your Cloudinary cloud name
- `API_KEY`: Your Cloudinary API key
- `API_SECRET`: Your Cloudinary API secret

### Razorpay Configuration (for payments)
- `RAZORPAY_KEY`: Your Razorpay key ID
- `RAZORPAY_SECRET`: Your Razorpay key secret

### Email Configuration (for sending emails)
- `MAIL_HOST`: SMTP host (e.g., smtp.gmail.com)
- `MAIL_USER`: Your email address
- `MAIL_PASS`: Your email app password (not regular password)

### Frontend URL
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:3000)

## Client Environment Variables

1. Copy the client environment template:
   ```bash
   cp env.template .env
   ```

2. Fill in the following variables in `.env`:

### Razorpay Configuration
- `REACT_APP_RAZORPAY_KEY`: Your Razorpay key ID (same as server)

### Backend API URL
- `REACT_APP_BASE_URL`: Backend server URL (default: http://localhost:4000)

### Other Frontend Variables
- `REACT_APP_APP_NAME`: Application name
- `REACT_APP_APP_VERSION`: Application version

## Getting API Keys

### MongoDB
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string

### Cloudinary
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account
3. Get your cloud name, API key, and API secret from the dashboard

### Razorpay
1. Go to [Razorpay](https://razorpay.com/)
2. Create a developer account
3. Get your key ID and key secret from the dashboard

### Gmail (for email)
1. Enable 2-factor authentication on your Gmail account
2. Generate an app password
3. Use the app password as `MAIL_PASS`

## Security Notes

- Never commit `.env` files to version control
- Use strong, unique values for `JWT_SECRET`
- Keep your API keys secure and don't share them
- Use different keys for development and production environments

## Example .env files

### server/.env
```
MONGODB_URL=mongodb://localhost:27017/studynotion
PORT=4000
JWT_SECRET=your_super_secret_jwt_key_here
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
RAZORPAY_KEY=rzp_test_your_key_id
RAZORPAY_SECRET=your_razorpay_secret
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_gmail_app_password
FRONTEND_URL=http://localhost:3000
```

### .env (root)
```
REACT_APP_RAZORPAY_KEY=rzp_test_your_key_id
REACT_APP_BASE_URL=http://localhost:4000
REACT_APP_APP_NAME=StudyNotion
REACT_APP_APP_VERSION=1.0.0
```
