# PetBuddy Adoption App

A pet adoption application with a React frontend and Python FastAPI backend, integrated with Supabase.

## Project Structure

- `screens/`: Frontend pages (UI screens).
- `src/`: Shared components and utilities.
- `src/utils/`: API client and helpers.
- `supabase/`: Database initialization (`init.sql`).
- `constants.ts`: Mock data and types (fallback data).
- `backend/`: FastAPI application code.

## Setup & Running

### Backend

1.  **Prerequisites**: Python must be installed.
2.  **Supabase Setup**:
    -   Create a project on [Supabase.com](https://supabase.com).
    -   Run the SQL in `supabase/init.sql` in the Supabase SQL Editor.
    -   Get your `SUPABASE_URL` and `SUPABASE_KEY` (anon public key).
3.  **Environment Variables**:
    -   Create `backend/.env` file.
    -   Add:
        ```
        SUPABASE_URL=your_url
        SUPABASE_KEY=your_key
        ```
4.  **Install & Run**:
    ```bash
    cd backend
    pip install -r requirements.txt
    python seed_data.py  # To populate database
    uvicorn main:app --reload
    ```
    The backend runs at `http://localhost:8000`.

### Frontend

1.  **Install**:
    ```bash
    npm install
    ```
2.  **Run**:
    ```bash
    npm run dev
    ```
    The app runs at `http://localhost:5173`.

## Features

-   **Frontend-Backend Integration**: The app attempts to fetch data from `http://localhost:8000/api`.
-   **Fallback**: If the backend is down, it seamlessly falls back to local mock data.
