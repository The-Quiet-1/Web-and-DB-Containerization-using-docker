# 🌐 Web-Application with Database using Docker

A complete **containerized full-stack web application** that includes:

- **Frontend** served by **Nginx**
- **Backend** built using **Node.js (Express)**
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
- Provides API endpoints
- Connects to PostgreSQL database
- Runs on port **3000**

**Database**
- **PostgreSQL**
- Stores application data

**Docker Compose**
- Builds and runs all containers
- Creates internal networking between services
- Manages volumes for persistent data

---

# 📁 Project Structure

```

project/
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
│   └── Dockerfile
│
├── db/
│   └── init.sql
|
├── docker-compose.yml
└── .gitignore

```

---

# ⚙️ How It Works

## Frontend (Nginx)

Located inside the **frontend/** folder.

Responsibilities:

- Serves static files (`HTML`, `CSS`, `JS`)
- Handles browser requests
- Proxies API calls to backend

Example proxy configuration:

```

/api → backend container

```

---

## Backend (Node.js + Express)

The backend:

- Handles API requests
- Communicates with PostgreSQL
- Runs inside its own Docker container
- Exposes port **3000**

Example API endpoint:

```

POST /api/bookings
GET  /api/bookings

```

---

## PostgreSQL Database

- Runs inside its own Docker container
- Stores application data
- Accessible internally by the backend container

Default port:

```

5432

````

---

# 🚀 How to Run the Project

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/The-Quiet-1/Web-and-DB-Containerization-using-docker/
cd Web-and-DB-Containerization-using-docker
````

---

## 2️⃣ Build and Start Containers

```bash
docker compose up --build -d
```

---

## 3️⃣ Verify Running Containers

```bash
docker ps
```

You should see containers similar to:

* `video-editing-frontend` (Frontend)
* `video-editing-backend` (Backend)
* `video-editing-db` (Database)

---

## 4️⃣ Open the Application

Open your browser and go to:

```
http://EC2-Public-IP 
```

The frontend is served by **Nginx on port 80**.

---

# 🗄️ PostgreSQL Database Access

### List running containers

```bash
docker ps
```

---

### Enter database container

```bash
docker exec -it video-editing-db bash
```

---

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

---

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

### Remove containers and volumes

```bash
docker compose down -v
```

### Rebuild containers

```bash
docker compose up --build
```

### View logs

```bash
docker compose logs -f
```

### View logs for specific service

```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f db
```

### Access backend container

```bash
docker exec -it video-editing-web sh
```

---

# 🛠 Technologies Used

* HTML
* CSS
* JavaScript
* Nginx
* Node.js
* Express.js
* PostgreSQL
* Docker
* Docker Compose

---

# 📄 License

This project is open-source and available for learning and modification.

---

# ✨ Author

Made with Docker, Node.js, and Nginx.


