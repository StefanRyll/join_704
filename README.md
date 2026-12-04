# Join – Kanban Task Management

> [!IMPORTANT]
> This application is a shared portfolio demo and is not intended
> for production use. Tasks and contacts are shared across all users
> and may be modified or deleted by others.
> Please do not enter personal, sensitive, or confidential information.

## Project Overview

Join is a web-based task management application inspired by the Kanban methodology. It allows users to create, organize, assign, and manage tasks through an interactive drag-and-drop board.

The application is built with HTML, CSS, and Vanilla JavaScript, using Firebase Authentication for user authentication and Cloud Firestore for persistent data storage.

Originally developed as a collaborative project during the frontend development program at Developer Akademie, Join was subsequently extensively refactored and further developed independently by Stefan Ryll.

The refactoring focused on improving code quality, maintainability, data management, error handling, and responsive design.

## Live Demo

**Try Join:** [Launch Application](https://stefan-ryll.com/join/)

You can explore the application using the guest login without creating a personal account.

## Screenshots

### Kanban Board

Organize and manage tasks across different workflow stages.

![Kanban Board](docs/screenshots/board.png)

### Summary Dashboard

Overview of task statistics, priorities, and upcoming deadlines.

![Summary Dashboard](docs/screenshots/summary.png)

### Task Creation

Create tasks with priorities, categories, assigned contacts, and subtasks.

![Add Task](docs/screenshots/addTask.png)

### Contact Management

Create, edit, and manage contacts for task assignments.

![Contacts](docs/screenshots/contacts.png)

## Features

### Task Management

- Create, edit, and delete tasks
- Drag-and-drop Kanban board
- Four workflow stages: To Do, In Progress, Await Feedback, and Done
- Task priorities: Urgent, Medium, and Low
- Task categories: User Story and Technical Task
- Due dates and task descriptions
- Subtask management with progress indicators
- Task search and filtering
- Assign multiple contacts to tasks

### Contact Management

- Create, edit, and delete contacts
- Alphabetically sorted contact list
- Individual contact details
- Color-coded contact avatars

### Dashboard

- Overview of task statistics
- Task status counters
- Urgent task overview
- Upcoming deadline display
- Time-based greeting

### Authentication

- User registration and login
- Guest login without registration
- Remember Me functionality
- Session restoration
- Logout functionality

### General

- Responsive design for desktop, tablet, and mobile devices
- Persistent data storage with Cloud Firestore
- Error handling and user feedback
- Predefined demo tasks and contacts
- Dynamic deadlines for demo tasks

## Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Object-oriented programming (OOP)
- Responsive web design

### Backend & Cloud Services

- Firebase Authentication
- Cloud Firestore

### Development Tools

- Vite
- npm
- Git & GitHub
- Visual Studio Code
- Chrome DevTools

## Project Structure

```text
join/
├── assets/
│   └── img/                 # Image assets
├── docs/
│   └── screenshots/         # Project documentation images
├── index/
│   └── Main/
│       ├── css/             # Stylesheets and responsive design
│       ├── data/
│       │   ├── dummyContacts.json
│       │   └── dummyTasks.json
│       ├── fonts/           # Local fonts
│       ├── IMG/             # Application images and icons
│       ├── js/
│       │   ├── classes/     # Object-oriented classes
│       │   ├── addtask-edittask.js
│       │   ├── addTask.js
│       │   ├── board.js
│       │   ├── contacts.js
│       │   ├── checkAccounts.js
│       │   ├── firebase.js
│       │   ├── finalPages.js
│       │   ├── saveLoad.js
│       │   └── ...
│       ├── addTask.html
│       ├── board.html
│       ├── contacts.html
│       ├── help.html
│       ├── index.html
│       ├── legalnotice.html
│       ├── login.html
│       ├── privacypolicy.html
│       ├── signup.html
│       └── summary.html
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

### Key Components

| Component       | Responsibility                                       |
| --------------- | ---------------------------------------------------- |
| `classes/`      | Object-oriented data models and page classes         |
| `firebase.js`   | Firebase integration                                 |
| `saveLoad.js`   | Data persistence, serialization, and deserialization |
| `finalPages.js` | Application initialization and page navigation       |
| `board.js`      | Kanban board and task management                     |
| `contacts.js`   | Contact management                                   |
| `data/`         | Predefined demo tasks and contacts                   |
| `css/`          | Application styling and responsive layouts           |
| `docs/`         | Project documentation                                |

## Installation & Setup

### Prerequisites

- Node.js (version 22 LTS recommended)
- npm
- Git
- A Firebase project

### 1. Clone the Repository

```bash
git clone https://github.com/StefanRyll/join_704.git
cd join_704
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Firebase

Create your own Firebase project and register a web application.

Enable the following Firebase services:

- Firebase Authentication
  - Email/Password
  - Anonymous Authentication
- Cloud Firestore

Create a `.env` file inside the `index/Main/` directory and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your own Firebase project configuration.

Configure your Firestore security rules to allow only the intended data access.

### 4. Start the Development Server

```bash
npm run dev
```

Open the application using the local URL displayed in the terminal.

### Environment Configuration

The `.env` file is excluded from version control through `.gitignore`.
Firebase configuration must be provided locally before starting the application.

## Firebase Integration

Join uses Firebase as a Backend-as-a-Service (BaaS) solution
for authentication and persistent data storage.

### Firebase Authentication

- Email and password registration
- Email and password login
- Anonymous authentication for guest access
- User profile management
- Authentication state restoration
- Session persistence with Remember Me functionality
- Logout functionality

### Cloud Firestore

Cloud Firestore is used to store and retrieve application data,
including tasks, subtasks, assigned contacts, and contact information.

The data management implementation includes:

- Serialization and deserialization of JavaScript objects
- Asynchronous database operations using async/await
- Initialization of predefined demo data
- Dynamic deadline generation for demo tasks
- Error handling for database operations
- Rollback mechanisms for selected operations

### Configuration

Firebase is initialized through a centralized configuration
in `firebase.js`, using environment variables provided by Vite.

Data persistence and retrieval are primarily managed
through `saveLoad.js`.

## Refactoring & Improvements

Following the original collaborative development, Join underwent
an extensive independent refactoring by Stefan Ryll.

The primary goals were to improve code quality, maintainability,
application stability, and data management.

### Architecture & Code Quality

- Improved separation of responsibilities
- Refactored complex functions into smaller, reusable functions
- Removed unused and redundant code
- Improved naming conventions and code readability
- Reduced unnecessary database requests
- Improved asynchronous control flow using async/await

### Authentication & Data Management

- Migrated data persistence to Cloud Firestore
- Integrated Firebase Authentication
- Implemented anonymous guest authentication
- Improved authentication state and session restoration
- Improved serialization and deserialization of objects
- Implemented rollback mechanisms for selected database operations
- Improved initialization of demo tasks and contacts
- Implemented dynamic deadlines for demo tasks

### Bug Fixes & Stability

- Improved task creation and editing
- Fixed subtask progress calculations
- Corrected dashboard task counters
- Improved task search and filtering
- Fixed guest session restoration errors
- Improved error handling and user feedback
- Improved page initialization and navigation

### User Interface & Responsiveness

- Improved responsive layouts
- Optimized Kanban board layout
- Improved contact management interface
- Improved overlay behavior and feedback messages
- Added missing image alternative texts

### Development Workflow

- Branch-based development using Git
- Incremental refactoring and testing
- Systematic debugging using Chrome DevTools
- Breakpoint-based error analysis
- Continuous code review and improvement

## Contributors

### Original Development

Join was originally developed as a collaborative project
during the frontend development program at Developer Akademie.

- Stefan Ryll
- Roman Schröder
- Dominik Hucka

### Refactoring & Further Development

The subsequent refactoring, Firebase migration, bug fixes,
code quality improvements, and further development were
carried out independently by Stefan Ryll.

### Maintainer

- **Stefan Ryll**
- [GitHub](https://github.com/StefanRyll)
- [Portfolio](https://stefan-ryll.com)

## License

This project is publicly available for educational reference
and portfolio demonstration purposes.

No open-source license is granted.

Unauthorized reproduction, modification, redistribution,
or commercial use is not permitted, except where permitted
by applicable law.

All rights remain with the respective copyright holders.
