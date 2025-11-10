#  Event Registration System

A simple Event Registration web project where users fill a form and data gets stored in a MySQL database.  
It has separate **frontend** and **backend** folders.

---

##  Technologies Used
- HTML, CSS, JavaScript (Frontend)
- Node.js + Express (Backend API)
- MySQL Database

---

##  Project Structure

```
DBMS Project/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── index.html
    ├── styles.css
    └── scripts.js
```

---

## How to Use (Clone & Run)

### Clone Project
```
git clone <repo-url>
cd DBMS Project
```

---

###  Database Setup (MySQL)
Run these queries:

```sql
CREATE DATABASE event_db;
USE event_db;

CREATE TABLE registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  branch VARCHAR(100),
  department VARCHAR(100),
  phone VARCHAR(20),
  event_name VARCHAR(100) NOT NULL,
  registration_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### Backend Setup
```
cd backend
npm install
```

Create `.env` inside backend folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=event_db
PORT=3000
```

Run server:
```
node server.js
```

 Output Expected:
```
Server running on port 3000
```

---

### 4️⃣ Frontend Setup
Open `frontend/index.html` in browser  
(Preferably with Live Server in VS Code)

---

✅ Now form will store data in MySQL  
✅ Table will show all registered users  
✅ Delete button will remove data from database

---

## ✅ Done ✅
You can modify UI or add admin login, CSV export, etc.
