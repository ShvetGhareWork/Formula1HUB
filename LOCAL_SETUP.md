# F1Hub - Quick Local Setup (Without Docker)

If Docker is having issues, you can run everything locally:

## Prerequisites
- Node.js 18+ installed
- MongoDB installed and running
- Redis installed and running (optional, app works without it)

## Step 1: Install MongoDB & Redis

### Windows (using Chocolatey):
```powershell
# Install MongoDB
choco install mongodb

# Install Redis (optional)
choco install redis-64

# Start MongoDB
mongod --dbpath C:\data\db

# Start Redis (in another terminal)
redis-server
```

### Or use MongoDB Atlas (Cloud):
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` with your connection string

## Step 2: Setup Environment
```bash
cd C:\Users\ghare\OneDrive\Desktop\F1

# Copy environment file
copy .env.example .env

# Edit .env and set:
# MONGO_URI=mongodb://localhost:27017/f1hub
# REDIS_URL=redis://localhost:6379
```

## Step 3: Install Dependencies

### Backend:
```bash
cd apps\backend
npm install
```

### Frontend:
```bash
cd ..\frontend
npm install
```

## Step 4: Seed Database
```bash
cd ..\backend
npm run seed
```

## Step 5: Start Services

### Terminal 1 - Backend:
```bash
cd apps\backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd apps\frontend
npm run dev
```

## Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- GraphQL: http://localhost:5000/graphql

## Troubleshooting

### MongoDB Not Running
```bash
# Windows: Start MongoDB service
net start MongoDB

# Or run manually:
mongod --dbpath C:\data\db
```

### Port Already in Use
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### npm install Errors
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## Docker Alternative (Simplified)

If you still want to use Docker but the full compose is failing, try running just MongoDB and Redis:

```bash
# Start only MongoDB and Redis
docker run -d -p 27017:27017 --name f1hub-mongo mongo:7.0
docker run -d -p 6379:6379 --name f1hub-redis redis:7.2-alpine

# Then run backend and frontend locally (see above)
```

## Next Steps

Once everything is running:
1. Visit http://localhost:3000
2. Login with admin credentials (see .env.example)
3. Import F1 data using ETL scripts (see etl/README.md)
