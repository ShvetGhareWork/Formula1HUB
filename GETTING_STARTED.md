# F1Hub - Getting Started Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env and set your values (or use defaults for local dev)
```

### Step 2: Start All Services
```bash
# Start MongoDB, Redis, Backend, Frontend with one command
docker-compose up -d

# Check logs
docker-compose logs -f
```

### Step 3: Seed Database
```bash
# Seed with sample data
cd apps/backend
npm run seed
```

**That's it!** Access the app at:
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend API: http://localhost:5000
- 📊 GraphQL: http://localhost:5000/graphql
- 🗄️ Mongo Express: http://localhost:8081

---

## 📥 Optional: Import Real F1 Data

### Download Kaggle Datasets
1. Go to Kaggle and download these datasets:
   - [Formula 1 World Championship (1950-2020)](https://www.kaggle.com/datasets/rohanrao/formula-1-world-championship-1950-2020)
   - [Formula 1 Race Data (1950-2017)](https://www.kaggle.com/datasets/cjgdev/formula-1-race-data-19502017)
   - [Formula One Race Results (1950-2022)](https://www.kaggle.com/datasets/ignale/formula-one-races-results-1950-2022)
   - [F1 Drivers Dataset](https://www.kaggle.com/datasets/dubradave/formula-1-drivers-dataset)

2. Extract all CSV files to `etl/input/` directory

### Run ETL
```bash
cd etl

# Install Python dependencies
pip install -r requirements.txt

# Preview what will be imported (dry run)
python merge_and_normalize.py --dry-run

# Import data
python merge_and_normalize.py

# Or reset and reimport
python merge_and_normalize.py --reset
```

---

## 🛠️ Development

### Backend Development
```bash
cd apps/backend

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests
npm test

# Seed database
npm run seed
```

### Frontend Development
```bash
cd apps/frontend

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Run E2E tests
npm test
```

---

## 📚 API Documentation

### REST API
Once the backend is running, visit:
- Swagger Docs: http://localhost:5000/api/docs

### GraphQL
- GraphQL Playground: http://localhost:5000/graphql

### Example Queries

**Get Drivers:**
```bash
curl http://localhost:5000/api/drivers?limit=10
```

**Get Season:**
```bash
curl http://localhost:5000/api/seasons/2024
```

**GraphQL Query:**
```graphql
query {
  drivers(limit: 5) {
    drivers {
      driverId
      forename
      surname
      nationality
      stats {
        totalWins
        totalPodiums
      }
    }
  }
}
```

---

## 🔐 Authentication

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Password123!"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@f1hub.com",
    "password": "Admin@123456"
  }'
```

Default admin credentials:
- Email: `admin@f1hub.com`
- Password: `Admin@123456`

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild images
docker-compose build

# Restart a specific service
docker-compose restart backend
```

---

## 🚢 Deployment

### Kubernetes
```bash
# Apply all manifests
kubectl apply -f infra/k8s/

# Check status
kubectl get pods -n f1hub

# View logs
kubectl logs -f deployment/backend -n f1hub
```

### Environment Variables for Production
Make sure to set these in production:
- `NODE_ENV=production`
- `MONGO_URI` (your MongoDB connection string)
- `REDIS_URL` (your Redis connection string)
- `JWT_SECRET` (strong random string)
- `JWT_REFRESH_SECRET` (strong random string)

---

## 🧪 Testing

### Backend Tests
```bash
cd apps/backend
npm test
```

### Frontend E2E Tests
```bash
cd apps/frontend
npm test
```

---

## 📁 Project Structure

```
F1Hub/
├── apps/
│   ├── backend/          # Node.js + Express + GraphQL
│   │   ├── src/
│   │   │   ├── config/   # Database, Redis, Logger
│   │   │   ├── models/   # Mongoose models
│   │   │   ├── routes/   # REST API routes
│   │   │   ├── graphql/  # GraphQL schema & resolvers
│   │   │   ├── middleware/
│   │   │   ├── jobs/     # Background workers
│   │   │   └── scripts/  # Seed scripts
│   │   ├── tests/
│   │   └── Dockerfile
│   └── frontend/         # Next.js 14
│       ├── app/          # Pages & layouts
│       ├── components/   # React components
│       ├── lib/          # API client
│       └── Dockerfile
├── etl/                  # Python ETL scripts
│   ├── merge_and_normalize.py
│   ├── requirements.txt
│   ├── input/           # Place CSV files here
│   └── logs/
├── infra/
│   └── k8s/             # Kubernetes manifests
├── .github/workflows/   # CI/CD pipeline
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🎨 Features

✅ Historical F1 data (1950-2025)  
✅ Driver profiles with career stats  
✅ Race details with lap times & pit stops  
✅ Season calendars & standings  
✅ Constructor/team profiles  
✅ Circuit information  
✅ Global search  
✅ Interactive charts  
✅ Real-time caching (Redis)  
✅ Authentication (JWT)  
✅ Admin panel  
✅ REST + GraphQL APIs  
✅ Responsive F1-themed UI  

---

## 🆘 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `docker-compose ps`
- Check connection string in `.env`

### Port Already in Use
- Change ports in `docker-compose.yml`
- Or stop conflicting services

### ETL Import Fails
- Ensure CSV files are in `etl/input/`
- Check MongoDB is accessible
- Review logs in `etl/logs/`

### Frontend Can't Connect to Backend
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check `NEXT_PUBLIC_API_BASE` in `.env`

---

## 📞 Support

For issues or questions:
1. Check the main README.md
2. Review API documentation at `/api/docs`
3. Check Docker logs: `docker-compose logs`

---

**Happy Racing! 🏎️🏁**
