# Project Report: Manufacturing Process Allocation and Tracking System

## 1. Introduction
The Manufacturing Process Allocation and Tracking System (MPATS) is designed to digitize the manual workflows of a manufacturing unit. It focuses on the primary departments: Planning, Production, Quality, and Dispatch.

## 2. Problem Statement
Manual tracking leads to information silos, inability to track high-priority jobs in real-time, and delayed report generation. MPATS provides a centralized platform for all stakeholders to access real-time data.

## 3. System Architecture
The system follows the **Model-View-Controller (MVC)** architectural pattern.
- **Model**: MySQL database with tables for Admin, Departments, Employees, Job Allocations, Process Status, and Reports.
- **View**: Responsive HTML5/CSS3 frontend using common CSS variables and Glassmorphism design principles.
- **Controller**: Node.js/Express backend handling API requests and business logic.

## 4. Module Functionality
### 4.1 Admin Module
- Secure login and authentication.
- Management of Departments (Planning, Production, Quality, Dispatch).
- Centralized dashboard for system monitoring.

### 4.2 Job Allocation Module
- Assigning specific manufacturing tasks to departments.
- Defining priority levels (High/Medium/Low).
- Setting start and target end dates.

### 4.3 Employee Module
- Viewing assigned tasks.
- Real-time updates of process status (Pending, In-Progress, Complete).

### 4.4 Report Module
- Performance summary by department.
- Completion percentage tracking for individual jobs.

## 5. Manufacturing Flows
The system pre-defines time-tracking estimates for common components:
- **Helical Gear**: 6–10 hours.
- **Valve Housing**: 3–5 hours.
- **Side Cover**: 1.5–2.5 hours.

## 6. Implementation Details
The project utilizes:
- **Node.js** for handling concurrent requests.
- **Express.js** for routing.
- **MySQL** for relational integrity matching the ER diagram.
- **JWT** for role-based authentication.

## 7. Conclusion
MPATS successfully transitions a manufacturing unit from paper-based tracking to a high-efficiency digital environment, ensuring better resource utilization and faster delivery cycles.
