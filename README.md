# Task Board Application

A full-stack task management application with organization-based access control, built with FastAPI and React.

## Features

- **Task Management**: Create, read, update, and delete tasks
- **Task Status Tracking**: Track tasks through pending, started, and completed states
- **Organization-Based Access**: Multi-tenant architecture with organization-level isolation
- **Authentication & Authorization**: Secure authentication using Clerk with role-based permissions
- **Modern UI**: React-based frontend with routing and protected routes
- **RESTful API**: FastAPI backend with automatic OpenAPI documentation

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: SQL toolkit and ORM
- **SQLite**: Database (easily swappable for PostgreSQL/MySQL)
- **Clerk**: Authentication and user management
- **Pydantic**: Data validation
- **Uvicorn**: ASGI server

### Frontend
- **React 19**: UI library
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **Clerk React**: Authentication components
- **ESLint**: Code linting

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── api/          # API route handlers
│   │   ├── core/         # Core functionality (auth, config, database)
│   │   ├── models/       # SQLAlchemy models
│   │   ├── schemas/      # Pydantic schemas
│   │   └── main.py       # FastAPI application entry point
│   ├── .env              # Environment variables
│   ├── pyproject.toml    # Python dependencies
│   └── start.py          # Server startup script
│
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── services/     # API services
    │   ├── styles/       # CSS styles
    │   └── App.jsx       # Main application component
    ├── .env              # Environment variables
    └── package.json      # Node dependencies
```

## Prerequisites

- Python 3.12+
- Node.js 18+
- npm or yarn
- Clerk account (for authentication)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment and install dependencies:
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -e .
```

3. Create a `.env` file with the following variables:
```env
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
FRONTEND_URL=http://localhost:5173
DATABASE_URL=sqlite:///./taskboard.db
```

4. Start the backend server:
```bash
python start.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Tasks

- `GET /api/tasks` - List all tasks for the organization
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{task_id}` - Get a specific task
- `PUT /api/tasks/{task_id}` - Update a task
- `DELETE /api/tasks/{task_id}` - Delete a task

### API Documentation

Interactive API documentation is available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Authentication & Authorization

The application uses Clerk for authentication with role-based access control:

- **View Permission**: Required to view tasks
- **Create Permission**: Required to create tasks
- **Edit Permission**: Required to update tasks
- **Delete Permission**: Required to delete tasks

All tasks are scoped to the user's organization, ensuring data isolation between different organizations.

## Task Status Flow

Tasks can be in one of three states:
1. **Pending**: Initial state for new tasks
2. **Started**: Task is in progress
3. **Completed**: Task is finished

## Development

### Backend Development

Run the backend with auto-reload:
```bash
cd backend
uvicorn app.main:app --reload
```

### Frontend Development

Run the frontend with hot module replacement:
```bash
cd frontend
npm run dev
```

### Linting

Frontend linting:
```bash
cd frontend
npm run lint
```

## Building for Production

### Backend

The backend can be deployed using any ASGI server:
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend

Build the frontend for production:
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## Environment Variables

### Backend
- `CLERK_SECRET_KEY`: Clerk secret key for backend authentication
- `CLERK_PUBLISHABLE_KEY`: Clerk publishable key
- `FRONTEND_URL`: Frontend URL for CORS configuration
- `DATABASE_URL`: Database connection string

### Frontend
- `VITE_CLERK_PUBLISHABLE_KEY`: Clerk publishable key for frontend
- `VITE_API_URL`: Backend API URL

## License

This project is private and proprietary.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request
