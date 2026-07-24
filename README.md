# 🌍 Travel Planner Portal

A responsive full-stack Travel Planner Portal built using **HTML, CSS, JavaScript, Flask, and JSON**. This application allows users to plan, manage, edit, search, and delete travel plans through a simple and user-friendly interface.

---

## 🚀 Features

- 🏠 Responsive Home Page
- ✈️ Add New Trip
- 📋 View All Trips
- ✏️ Edit Existing Trip
- 🗑️ Delete Trip
- 🔍 Search Trips by Destination
- 📊 Dashboard Statistics
- 💾 Data Stored in JSON File
- 🌐 Flask Backend with REST APIs
- ⚡ Fetch API with Async/Await

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Python
- Flask
- Flask-CORS
- JSON

---

## 📂 Project Structure

```text
travel-planner/
│
├── app.py
├── requirements.txt
├── README.md
├── data/
│   └── trips.json
├── templates/
│   └── index.html
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── travel-bg.jpg
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-link>
```

### 2. Open the project folder

```bash
cd travel-planner
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in your browser

```
http://127.0.0.1:5000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /trips | Get all trips |
| POST | /trips | Add a new trip |
| PUT | /trips/<id> | Update a trip |
| DELETE | /trips/<id> | Delete a trip |

---

## 📸 Application Modules

- Home Page
- Trip Planner Form
- Trip Dashboard
- Search Trips
- Edit Trip
- Delete Trip

---

## 🎯 Learning Outcomes

This project demonstrates:

- CRUD Operations
- REST