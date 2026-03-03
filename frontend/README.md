# Cardio Disease Prediction Frontend

This is a React frontend for the Cardio Disease Prediction model.

## Setup

1.  Make sure you are in the `frontend` directory.
2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```

## Running the Application

1.  **Start the Backend API**:
    Open a terminal in the root directory (`cardio-main/cardio-main`) and run:
    ```bash
    uvicorn api:app --reload
    ```
    This will start the API server on `http://localhost:8000`.

2.  **Start the Frontend**:
    Open a new terminal in the `frontend` directory and run:
    ```bash
    npm run dev
    ```
    This will start the React development server (usually on `http://localhost:5173`).

3.  Open your browser and navigate to the local URL provided by Vite.

## Project Structure

- `src/App.jsx`: Main application component containing the form and logic.
- `src/App.css`: Styles for the application.
