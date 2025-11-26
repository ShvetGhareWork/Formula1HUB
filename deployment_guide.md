# F1Hub Deployment Guide

This guide outlines the steps to deploy the F1Hub application.
- **Backend**: Deployed on [Render](https://render.com)
- **Frontend**: Deployed on [Vercel](https://vercel.com)

## Prerequisites

1.  **GitHub Repository**: Ensure your project is pushed to a GitHub repository.
2.  **MongoDB Atlas**: You need a cloud-hosted MongoDB database (e.g., MongoDB Atlas).
    *   Create a cluster.
    *   Get the connection string (URI).
    *   Allow access from anywhere (`0.0.0.0/0`) or whitelist Render's IP addresses.

---

## Part 1: Deploy Backend to Render

1.  **Create a Render Account**: Log in to [Render](https://dashboard.render.com/).
2.  **New Web Service**:
    *   Click **New +** -> **Web Service**.
    *   Connect your GitHub repository.
3.  **Configure Service**:
    *   **Name**: `f1hub-backend` (or similar)
    *   **Root Directory**: `apps/backend` (Important!)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
4.  **Environment Variables**:
    *   Scroll down to "Environment Variables" and add:
        *   `MONGODB_URI`: Your MongoDB Atlas connection string (e.g., `mongodb+srv://...`)
        *   `NODE_ENV`: `production`
        *   `PORT`: `10000` (Render usually sets this automatically, but good to be explicit)
        *   `CORS_ORIGIN`: `*` (Initially allow all, later update to your Vercel frontend URL)
5.  **Deploy**: Click **Create Web Service**.
6.  **Wait**: Wait for the build to finish. Once "Live", copy the **onrender.com URL** (e.g., `https://f1hub-backend.onrender.com`).

---

## Part 2: Deploy Frontend to Vercel

1.  **Create a Vercel Account**: Log in to [Vercel](https://vercel.com).
2.  **Add New Project**:
    *   Click **Add New...** -> **Project**.
    *   Import your GitHub repository.
3.  **Configure Project**:
    *   **Framework Preset**: Next.js (Should be auto-detected)
    *   **Root Directory**: Click "Edit" and select `apps/frontend`.
4.  **Environment Variables**:
    *   Expand "Environment Variables".
    *   Add:
        *   `NEXT_PUBLIC_API_URL`: The URL of your deployed backend + `/api` (e.g., `https://f1hub-backend.onrender.com/api`).
5.  **Deploy**: Click **Deploy**.
6.  **Wait**: Vercel will build and deploy your frontend.

---

## Part 3: Final Configuration

1.  **Update CORS (Optional but Recommended)**:
    *   Once your frontend is live (e.g., `https://f1hub-frontend.vercel.app`), go back to Render.
    *   Update the `CORS_ORIGIN` environment variable to your specific Vercel URL to restrict access.

## Troubleshooting

*   **Backend Connection Issues**: Check the Render logs. Ensure `MONGODB_URI` is correct and your IP whitelist allows connections.
*   **Frontend API Errors**: Check the Network tab in your browser. Ensure `NEXT_PUBLIC_API_URL` does **not** have a trailing slash if your code appends one, or vice versa. Your code appends `/api`, so the variable should be the base URL (e.g., `https://.../api`).
    *   *Note*: In your `api.js`, you use `${API_URL}${endpoint}`. If `API_URL` is `.../api`, then `endpoint` should start with `/`.
