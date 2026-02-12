# Viva Questions & Answers

## 1. What is the main objective of this project?
**Answer**: The objective is to automate the job allocation and tracking process in a manufacturing environment. It replaces manual paper-based tracking with a real-time digital system to monitor department performance and process status.

## 2. Explain the technology stack used.
**Answer**: 
- **Frontend**: HTML5, CSS3, and Vanilla JavaScript.
- **Backend**: Node.js with Express framework.
- **Database**: MySQL for structured data storage.
- **Authentication**: JWT (JSON Web Tokens) for secure, stateless sessions.

## 3. How does the ER Diagram relate to your database tables?
**Answer**: The database schema is strictly mapped from the ER Diagram. Entities like Admin, Department, Employee, and Job Allocation are tables, and the relationships (e.g., Admin creates Department) are implemented using Foreign Keys.

## 4. How do you handle job priority?
**Answer**: Job priority (High, Medium, Low) is defined in the `Job_Allocation` table. This allows the planning department to highlight critical tasks and helps employees prioritize their daily workload.

## 5. Explain the Manufacturing Process Flow for a "Helical Gear".
**Answer**:
1. **Planning**: 1-2 hours for material and machine scheduling.
2. **Production**: 4-6 hours for cutting and machining.
3. **Quality**: 1 hour for inspection.
4. **Dispatch**: 1 hour for packing.
Total time is approximately 6-10 hours.

## 6. How is the "Process Status" updated?
**Answer**: Floor engineers or assigned employees log into the Employee Portal. They select their allocated job and update the status from 'Pending' to 'In-Progress' or 'Complete'. This immediately reflects in the Admin Dashboard.

## 7. What is the role of the Department table?
**Answer**: The Department table categorizes work zones. It ensures that employees are grouped by their expertise (e.g., Quality Control engineers only see Quality tasks) and allows managers to view efficiency by department.

## 8. What security measures are implemented?
**Answer**:
- **Role-based access**: Admins have full control, while employees have restricted access to status updates only.
- **Session management**: Tokens are used to ensure that only authenticated users can access the system.
- **Input sanitization**: Prevent SQL injection and other vulnerabilities.

## 9. What are the advantages of this system over a manual one?
**Answer**: Reduced data redundancy, real-time tracking, elimination of paper-based errors, and automated report generation for management reviews.

## 10. How can this system be expanded in the future?
**Answer**: Integrating IoT sensors for automatic machine logging, adding a vendor management module, and implementing AI-driven production scheduling.
