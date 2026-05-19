# AI-Based Smart Complaint Management System

This is the complete source code for the AI-Based Smart Complaint Management System (MERN Stack). 

## How to Run Locally

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your MongoDB URI in `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the server:
   ```bash
   node index.js
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```

---

## Deployment on Render

This project is configured as a Monorepo to deploy BOTH Frontend and Backend as a single Web Service on Render.

1. Push this entire repository to your GitHub account.
2. Go to [Render.com](https://render.com) and click **New > Web Service**.
3. Connect your GitHub repository.
4. Use the following configuration:
   - **Root Directory:** *(leave blank)*
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
5. Add the Environment Variables on Render:
   - `MONGO_URI`: (Your MongoDB Connection String)
   - `JWT_SECRET`: (Any secure secret text)
6. Click **Create Web Service**. 

Render will automatically install frontend packages, build the React app, install backend packages, and start the Express server which serves both your API and the built React app.

---

## ESE Examination Deliverables (Instructions for Student)

To complete your PDF submission, follow these steps:

1. **Code:** Copy the main code blocks from `frontend/src` and `backend/` directories.
2. **Code output (screenshots):** 
   - Run the app locally and take screenshots of Login, Registration, Dashboard, and AI Analysis UI.
3. **Postman / Thunder Client:**
   - Test endpoints (`POST /api/users/register`, `POST /api/users/login`, `POST /api/complaints`, `GET /api/complaints`, `POST /api/ai/analyze`). Take screenshots. Ensure you send the Bearer Token in headers for protected routes!
4. **MongoDB screenshots:**
   - Log into MongoDB Atlas, navigate to Collections, and take a screenshot showing the `users` and `complaints` collections with your stored data.
5. **Render deployment successful (screenshot):**
   - Take a screenshot of the green "Live" status on your Render dashboard.
6. **Render testing live URL:**
   - Take a screenshot of your app running on the `your-app-name.onrender.com` domain.
