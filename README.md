# Manufacturing Process Allocation and Tracking System

A complete web-based application for automating job allocation, process tracking, employee assignment, and report generation in a manufacturing company.

## Project Structure

- `frontend/`: HTML, CSS, and JS files for the user interface.
- `backend/`: Node.js + Express API server.
- `database/`: SQL schema and sample data.
- `documentation/`: System analysis and project reports.

## Features

- **Admin Module**: Login, Department Management, Job Allocation, Reports.
- **Department Module**: Employee Assignment, Performance Tracking.
- **Employee Module**: Task View, Process Status Updates.
- **Job Tracking**: Priority-based allocation with start/end dates.
- **Manufacturing Flows**: Pre-configured flows for Helical Gear, Valve Housing, and Side Cover.

## Setup Instructions

### Database
1. Open MySQL Workbench or any MySQL client.
2. Execute the scripts in `database/schema.sql` and `database/sample_data.sql`.

### Backend
1. Navigate to the `backend/` directory.
2. Run `npm install` to install dependencies.
3. Create a `.env` file (one has been provided for you) and update db credentials.
4. Run `npm run dev` to start the server.

### Frontend
1. Open `frontend/pages/login.html` in your browser.
2. Use the following credentials to log in:
   - **Username**: `admin`
   - **Password**: `admin123`

## Technology Stack
- **Frontend**: HTML5, CSS3 (Vanilla + Glassmorphism), JavaScript (Fetch API)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Architecture**: MVC Pattern
