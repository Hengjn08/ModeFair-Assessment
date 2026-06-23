# ModeFair POS System

A comprehensive Point of Sale (POS) system designed for small food and beverage businesses. Built with React frontend and Spring Boot backend.

## 🎯 Overview

ModeFair POS is a modular Point of Sale system for small food and beverage businesses. Currently, two core modules are implemented:

- **Menu Management**: Organize food/beverage offerings with categories and items
- **Table Management**: Track table status and assign staff

Future modules will add order processing, kitchen workflows, payments, and business analytics.

## ✨ Features

### Phase 1 (Currently Implemented)

- ✅ **Menu Module**: Full CRUD for categories and menu items with preparation types
- ✅ **Table Management**: Create tables, assign servers, track status (VACANT/OCCUPIED/PENDING_PAYMENT), view history

### Phase 2 (In Development)

- 🔄 **Order Management**: Order creation, item tracking, preparation status
- 🔄 **Kitchen Display System**: Real-time kitchen order queue
- 🔄 **Payment Module**: Bill calculation and payment processing
- 🔄 **Reporting**: Sales analytics and dashboards

### Phase 3 (Future)

- User authentication & authorization
- Multi-user support with role-based access
- Advanced analytics and reporting
- Inventory management
- Customer loyalty program

## 🛠 Tech Stack

### Frontend

- **React 18.2.0** - UI library
- **React Router v6.16.0** - Client-side routing
- **Axios 1.5.0** - HTTP client
- **Recharts 2.10.0** - Data visualization
- **CSS3** - Styling

### Backend

- **Spring Boot 3.1.5** - Framework
- **Java 17** - Programming language
- **Spring Data JPA** - ORM
- **Lombok** - Boilerplate reduction
- **H2 Database** - Development database (in-memory)
- **WebSocket** - Real-time communication
- **Maven** - Build tool

## 📋 Prerequisites

Before running the application, ensure you have:

- **Java 17 or higher**

  ```bash
  java -version
  ```

- **Node.js 16+ and npm**

  ```bash
  node -v
  npm -v
  ```

- **Maven 3.6+** (for backend)

  ```bash
  mvn -version
  ```

  If Maven is not installed, [download it here](https://maven.apache.org/download.cgi) or use a package manager:

  ```bash
  # Windows (using chocolatey)
  choco install maven

  # macOS (using homebrew)
  brew install maven

  # Linux (Ubuntu/Debian)
  sudo apt-get install maven
  ```

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/Hengjn08/ModeFair-Assessment.git
cd ModeFair-Assessment
```

### 2. Backend Setup & Start

```bash
cd pos-system/backend

# Build the project (downloads dependencies)
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start on **http://localhost:8080**

**Automatic Features:**

- H2 in-memory database created automatically
- Seed data (12 menu items across 4 categories + 15 restaurant tables) loaded on startup
- Console output confirms successful startup

### 3. Frontend Setup & Start

Open a **new terminal**:

```bash
cd pos-system/frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will start on **http://localhost:3000**

### 4. Access the Application

Open your browser and navigate to:

- **Main App**: http://localhost:3000
- **Backend API**: http://localhost:8080/api

## 📁 Project Structure

```
pos-system/
├── backend/
│   ├── src/main/java/com/modefair/pos/
│   │   ├── config/          # Configuration & seed data
│   │   ├── model/           # JPA entities
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── repository/      # Data access layer
│   │   ├── service/         # Business logic
│   │   └── controller/      # REST endpoints
│   ├── pom.xml              # Maven dependencies
│   └── application.properties # Configuration
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── styles/          # CSS files
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   └── package.json         # npm dependencies
└── README.md                # This file
```

## 🔌 API Endpoints

### Menu Management

```
GET    /api/menu/categories              # Get all categories
GET    /api/menu/categories/active       # Get active categories only
GET    /api/menu/categories/{id}         # Get category by ID
POST   /api/menu/categories              # Create category
PUT    /api/menu/categories/{id}         # Update category
DELETE /api/menu/categories/{id}         # Delete category

GET    /api/menu/items                   # Get all menu items
GET    /api/menu/items/active            # Get active items only
GET    /api/menu/items/{id}              # Get item by ID
GET    /api/menu/items/category/{categoryId} # Get items by category
POST   /api/menu/items                   # Create menu item
PUT    /api/menu/items/{id}              # Update menu item
DELETE /api/menu/items/{id}              # Delete menu item
```

### Table Management

```
GET    /api/tables                       # Get all tables
GET    /api/tables/{id}                  # Get table by ID
GET    /api/tables/number/{tableNumber}  # Get table by number
GET    /api/tables/status/{status}       # Get tables by status
GET    /api/tables/{id}/history          # Get table status history
POST   /api/tables                       # Create table
PUT    /api/tables/{id}/status           # Update table status
PUT    /api/tables/{id}/assign-server    # Assign server to table
DELETE /api/tables/{id}                  # Delete table
```

## 📊 Seed Data

The application auto-loads sample data on first run:

### Menu Categories (4)

- Main Course
- Appetizers
- Beverages
- Desserts

### Menu Items (12)

- 4 Main courses (Grilled Chicken, Salmon, Beef Steak, Pasta)
- 3 Appetizers (Calamari, Bruschetta, Spring Rolls)
- 3 Beverages (Soft Drinks, Iced Tea, Coffee)
- 2 Desserts (Chocolate Cake, Tiramisu)

### Tables (15)

- 5 tables with 2-seat capacity
- 5 tables with 4-seat capacity
- 3 tables with 6-seat capacity
- 2 tables with 8-seat capacity

## 🎨 Pages

### Frontend Pages

- **Dashboard** (`/`) - Main landing page
- **Menu Browser** (`/menu`) - Customer view of menu
- **Menu Management** (`/menu/manage`) - Admin menu editing
- **Floor Plan** (`/tables`) - Table status overview
- **Table Management** (`/tables/manage`) - Admin table creation & management

## 🐛 Troubleshooting

### Backend Issues

**Maven command not found:**

```bash
# Ensure Maven is installed and in PATH
mvn -v

# If not installed, use the installation instructions above
```

**Port 8080 already in use:**

```bash
# Change port in application.properties
server.port=8081
```

**Database errors:**
The application uses H2 in-memory database which automatically creates/drops on startup. No manual database setup required.

### Frontend Issues

**Port 3000 already in use:**

```bash
# npm will prompt to use a different port
```

**Dependencies not installing:**

```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**API connection errors:**

- Ensure backend is running on http://localhost:8080
- Check browser console for CORS errors
- Verify both services are on different ports

## 📈 Development Workflow

```bash
# Start backend (Terminal 1)
cd pos-system/backend
mvn spring-boot:run

# Start frontend (Terminal 2)
cd pos-system/frontend
npm start

# Make changes to code
# Frontend auto-reloads on save
# Backend requires restart for Java changes
```

## 🔄 Version Control

The project is initialized with Git:

```bash
# Check status
git status

# Commit changes
git commit -m "Your message"

# Push to repository
git push origin main
```

## 📝 Environment Configuration

### Backend Configuration

Edit `pos-system/backend/src/main/resources/application.properties`:

```properties
# Port
server.port=8080

# Database (H2 in-memory)
spring.datasource.url=jdbc:h2:mem:pos_system
spring.h2.console.enabled=true

# Hibernate
spring.jpa.hibernate.ddl-auto=create-drop
```

### Frontend Configuration

Edit `pos-system/frontend/package.json`:

```json
"proxy": "http://localhost:8080"
```

## 🚀 Deployment

For production deployment:

1. **Backend**: Build WAR/JAR and deploy to server

   ```bash
   mvn clean package
   ```

2. **Frontend**: Build optimized bundle

   ```bash
   npm run build
   ```

3. Switch from H2 to production database (MySQL, PostgreSQL)

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Router Guide](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## 📄 License

This project is part of the ModeFair Assessment.

## 👨‍💻 Author

Created as part of ModeFair Assessment project.

---

**Last Updated**: June 2026

**Current Version**: 0.1.0 (Alpha)

For issues or questions, please check the project repository or contact the development team.
