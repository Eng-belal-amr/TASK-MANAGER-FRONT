# TASK MANAGER

A fully functional **Task Manager Web Application** designed to help users create, manage, organize, and track their daily tasks with ease. The application is built using **HTML**, **CSS**, **JavaScript**, and **Bootstrap 5**, and includes a full dark mode system, admin panel, message management, and persistent data storage using **LocalStorage**.

---

## 🎯 Project Overview
A complete task management system that provides:
- ✔️ Task creation and organization
- ✔️ Admin dashboard for message management
- ✔️ Dark/Light theme toggle
- ✔️ Contact form with message storage
- ✔️ Full responsiveness (Bootstrap 5)
- ✔️ LocalStorage data persistence

---

## ✨ Features
### 🔹 **Task Management (CRUD)**
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed/pending

### 🔹 **Filter & Search**
- Filter tasks by **status** or **priority**
- Search by task title

### 🔹 **Dark Mode**
- Toggle theme with a single click
- Auto‑save theme in LocalStorage
- Works across **all pages**

### 🔹 **Admin Panel**
- View user messages
- Mark messages as read/unread
- Delete messages
- Reply to messages via email
- Login required

### 🔹 **Contact Form**
- Users can send messages to admin
- Messages saved locally

### 🔹 **Responsive Design**
- Powered by Bootstrap 5
- Mobile‑friendly UI

---

## 📁 Pages Structure
```
TASK-MANAGER/
├── index.html         # Home page
├── tasks.html         # View & manage tasks
├── add-task.html      # Add/edit tasks
├── contact.html       # Contact form
├── admin.html         # Admin dashboard
├── login.html         # Admin login
├── about.html         # About page
├── css/               # Styles
├── js/                # JavaScript logic
└── assets/            # Images / icons
```

---

## 🛠️ Technologies Used
- **HTML5** – Structure
- **CSS3** – Styling & animations
- **Bootstrap 5** – Responsive UI framework
- **Bootstrap Icons** – Icons library
- **JavaScript (ES6+)** – Application logic
- **LocalStorage** – Persistent browser storage

---

## 🚀 Setup & Installation
### **Method 1: Open Directly**
1. Download the project
2. Open `index.html` in your browser
3. No server required

### **Method 2: Using VS Code Live Server**
1. Install Live Server extension
2. Right‑click `index.html`
3. Select **Open with Live Server**
4. Opens at: `http://localhost:5500`

### **Method 3: Using XAMPP/WAMP**
1. Copy all files into `htdocs` (XAMPP) or `www` (WAMP)
2. Start Apache
3. Visit: `http://localhost/task-manager`

---

## 📱 How to Use
### **For Regular Users**
#### 🏠 *Home Page (index.html)*
- Overview of features
- Quick links

#### 📋 *Tasks Page (tasks.html)*
- View all tasks
- Edit / Delete / Search
- Filter by status or priority
- Mark tasks as completed

#### ➕ *Add Task (add-task.html)*
- Add title, description, priority, due date
- Edit existing tasks

#### ✉️ *Contact Page (contact.html)*
- Users send messages
- Saved in LocalStorage

### **For Admin**
#### 🔐 *Login Page*
```
Username: admin
Password: 123456
```

#### 🛠️ *Admin Dashboard (admin.html)*
- View messages
- Mark as read/unread
- Delete or reply
- Auto‑logout after 1 hour

---

## 🌙 Dark Mode
- Works across all pages
- Saves theme automatically
- Accessible from navbar

---

## 🔐 Admin Panel Security
- Requires login
- Session management
- Auto‑logout after 1 hour
- Logout button included

---

## 💾 Data Storage
### **Tasks Structure**
```json
{
  "tasks": [
    {
      "id": 1234567890,
      "title": "Complete project",
      "description": "Finish the project",
      "priority": "high",
      "status": "pending",
      "dueDate": "2024-12-20",
      "createdAt": "2024-12-15"
    }
  ]
}
```

### **Messages Structure**
```json
{
  "contactMessages": [
    {
      "id": 1234567890,
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Feedback",
      "message": "Great app!",
      "date": "2024-12-15T10:30:00Z",
      "read": false
    }
  ]
}
```

---

## 🔧 Code Structure
### **Task Management Functions**
```js
getTasksFromStorage();   // Get all tasks
saveTasksToStorage();    // Save tasks
generateTaskId();        // Unique ID generator
filterTasks();           // Filter tasks
toggleTaskStatus();      // Toggle complete/pending
```

### **Admin Functions**
```js
getMessagesFromStorage();
saveMessagesToStorage();
viewMessage();
deleteMessage();
markAllAsRead();
```

---

## 📊 Testing with Sample Data
In `add-task.html`:
```js
// Uncomment to initialize sample tasks
// initializeSampleTasks();
```

---

## 🐛 Troubleshooting
### Dark mode not working?
- Clear browser cache
- Check console

### Data not saving?
- LocalStorage disabled?

### Admin login fails?
- Use default credentials (admin / 123456)
- Clear LocalStorage

---

## 🚀 Future Enhancements
- Export tasks (PDF/CSV)
- Task categories / tags
- Email notifications
- Calendar integration
- Task sharing
- Analytics dashboard
- Multi‑language support
- PWA support (offline mode)

---

## 📜 License
This project is for educational and personal portfolio purposes.

---

## 👨‍💻 Author
**Belal Amr**
