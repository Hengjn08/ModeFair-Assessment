# F&B POS System - Project Structure

```
pos-system/
├── backend/                    # Spring Boot Backend (Java)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/modefair/pos/
│   │   │   │       ├── config/          # Configuration classes
│   │   │   │       ├── controller/      # REST Controllers
│   │   │   │       ├── service/         # Business Logic
│   │   │   │       ├── model/           # JPA Entity Models
│   │   │   │       ├── repository/      # Data Access Layer
│   │   │   │       └── dto/             # Data Transfer Objects
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
├── frontend/                   # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # React Components
│   │   ├── pages/              # Page Components
│   │   ├── services/           # API Services
│   │   ├── hooks/              # Custom Hooks
│   │   ├── styles/             # CSS Styles
│   │   ├── utils/              # Utility Functions
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── docs/                       # Documentation
│   └── PRD.md
└── .gitignore
```

## Setup Instructions

### Backend (Spring Boot)

1. Navigate to `backend/` directory
2. Run: `mvn clean install`
3. Run: `mvn spring-boot:run`
4. Server will start on `http://localhost:8080/api`

### Frontend (React)

1. Navigate to `frontend/` directory
2. Run: `npm install`
3. Run: `npm start`
4. App will open on `http://localhost:3000`

### Database

1. Create MySQL database: `CREATE DATABASE pos_system;`
2. Update connection details in `backend/src/main/resources/application.properties`

## Modules

- **Menu Module** - Manage menu items and categories
- **Table Management** - Track table status and assignments
- **Order Management** - Create and modify orders
- **Kitchen Display System (KDS)** - Real-time kitchen order queue
- **Payment Module** - Process payments and bill splitting
- **Reporting Module** - Sales analytics and reports
