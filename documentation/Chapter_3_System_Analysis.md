# Chapter 3: System Analysis

## 3.1 Existing System
The manual tracking of manufacturing processes often leads to delays, miscommunication, and data entry errors. Paper-based job cards are difficult to update in real-time and provide no centralized overview for management.

## 3.2 Proposed System
The **Manufacturing Process Allocation and Tracking System** is a digital solution designed to streamline the workflow from Planning to Dispatch. Key improvements include:
- Real-time status updates from the production floor.
- Automated report generation based on job completion.
- Centralized database for employee and department monitoring.
- Role-based access control for Admins and Employees.

## 3.3 ER Diagram Explanation
- **Admin**: The root entity responsible for system configuration and department creation.
- **Department**: Divides the manufacturing floor into logical zones (Planning, Production, etc.).
- **Employee**: Assigned to specific departments to execute manufacturing tasks.
- **Job Allocation**: Connects departments, employees, and timelines to a specific manufacturing process.
- **Process Status**: Tracks the lifecycle of a job (Pending, In-Progress, Complete).
- **Report**: Generated based on process status to analyze performance and completion.

## 3.4 Feasibility Study
- **Technical**: Uses widely supported technologies (Node.js, MySQL).
- **Economic**: Reduces operational costs by minimizing delays and paper usage.
- **Operational**: Simple UI ensures that floor engineers can update status with minimal training.

## 3.5 Advantages & Limitations
### Advantages
- Enhanced transparency across departments.
- Faster response to bottlenecks in production.
- Precise tracking of high-priority jobs.

### Limitations
- Requires constant network connectivity for real-time updates.
- Initial data entry of historical jobs may be time-consuming.
