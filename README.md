
# 🚀  Production-Ready DevOps Project 🌐 

A complete **containerized full-stack web application** that includes:

- **Frontend** served by **Nginx**
- **Backend** built using **Node.js (Express) + PM2**
- **PostgreSQL Database**
- **Docker Compose** to orchestrate all services

This project demonstrates how multiple services run in separate Docker containers and communicate using Docker networking.

---

# 📌 Overview

This project demonstrates a **multi-service containerized architecture** where each component runs in its own container.

### Components

**Frontend**
- HTML, CSS, JavaScript
- Served using **Nginx** Port: 80
- Handles the user interface

**Backend**
- Built using **Node.js + Express**
- Managed using **PM2 (pm2-runtime)**
- Provides API endpoints
- Connects to PostgreSQL database
- Runs on port **3000**

👉 PM2 is used for:
- Auto restart on crash
- Faster shutdown
- Process monitoring 

**Database**
- **PostgreSQL**
- Stores application data

**Docker Compose**
- Builds and runs all containers
- Creates internal networking between services
- Manages volumes for persistent data

---

# ⚙️ PM2 Setup

The backend uses **PM2 with `pm2-runtime` inside Docker**.

👉 Use the following command in your **backend/Dockerfile.**

```Dockerfile
CMD ["pm2-runtime", "ecosystem.config.js"]
```

PM2 in Docker ensures:

* Graceful shutdown
* Process reliability
* Better production control (PM2)


---

# 📁 Project Structure

```
Video-Edit-Booking-App/
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── ecosystem.config.js   
│   └── Dockerfile
│
├── db/
│   └── init.sql
|
├── docker-compose.yml
├── .env              #(not pushed)
└── .gitignore
```

---

# ⚙️ How It Works

## Frontend (Nginx)

Located inside the **frontend/** folder.

Responsibilities:

* Serves static files (`HTML`, `CSS`, `JS`)
* Handles browser requests
* Proxies API calls to backend

Example proxy configuration:

```
/api → backend container
```

---

## Backend (Node.js + Express + PM2)

The backend:

* Handles API requests
* Communicates with PostgreSQL
* Runs inside its own Docker container
* Managed by PM2
* Exposes port **3000**

Example API endpoint:

```
POST /api/bookings
GET  /api/bookings
```

---

## PostgreSQL Database

* Runs inside its own Docker container
* Stores application data
* Accessible internally by the backend container

Default port:

```
5432
```

---

# 🚀 How to Run the Project

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/The-Quiet-1/Video-Edit-Booking-App.git
cd Video-Edit-Booking-App
```
----
# 🔐 Environment Variables

This project uses a `.env` file to manage sensitive data securely.

### Create `.env` file:

```env
DB_HOST=db
DB_USER=postgres
DB_PASSWORD=password123
DB_NAME=video_booking
DB_PORT=5432

POSTGRES_USER=postgres
POSTGRES_PASSWORD=password123
POSTGRES_DB=video_booking
````

---

## 3️⃣ Build and Start Containers

```bash
docker compose up --build -d
```

---

## 4️⃣ Verify Running Containers

```bash
docker ps
```

---

## 5️⃣ Open the Application

```
http://EC2-Public-IP
```

---

# 🧪 PM2 Commands

Check PM2 inside container:

```bash
docker exec -it video-editing-backend pm2 list
```

View logs:

```bash
docker exec -it video-editing-backend pm2 logs
```

Monitor:

```bash
docker exec -it video-editing-backend pm2 monit
```

---

# 🗄️ PostgreSQL Database Access
### Enter database container

```bash
docker exec -it video-editing-db bash
```

### Login to PostgreSQL

```bash
psql -U postgres -d video_booking
```
---

### Show tables

```sql
\dt
```
### View Table Records

```sql
SELECT * FROM bookings;
```

---

### Exit PostgreSQL

```
\q
```

### Exit container

```
exit
```

---

# 🔌 API Endpoints

| Endpoint        | Method | Description     |
| --------------- | ------ | --------------- |
| `/`             | GET    | Serves frontend |
| `/api/bookings` | GET    | Fetch bookings  |
| `/api/bookings` | POST   | Create booking  |

---

# 📦 Useful Docker Commands

### Start services

```bash
docker compose up -d
```

### Stop services

```bash
docker compose down
```

### Logs

```bash
docker compose logs -f
```

---

# 🛠 Technologies Used

* HTML
* CSS
* JavaScript
* Nginx
* Node.js
* Express.js
* PM2
* PostgreSQL
* Docker
* Docker Compose

---

# 📄 License

This project is open-source and available for learning and modification.

---

# ✨ Author

Made with Docker, Node.js, Nginx, and PM2.


