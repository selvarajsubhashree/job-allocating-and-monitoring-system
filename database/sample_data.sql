-- Sample Data for Manufacturing Process Allocation and Tracking System

USE manufacturing_db;

-- Insert Admins (Passwords should be hashed in a real app, using 'admin123' for now)
INSERT INTO Admin (username, password) VALUES ('admin', 'admin123');

-- Insert Departments
INSERT INTO Department (dept_name, dept_description, admin_id) VALUES 
('Planning', 'Responsible for initial job strategy and resource planning.', 1),
('Production', 'Main manufacturing and assembly department.', 1),
('Quality', 'Ensures products meet specifications and standards.', 1),
('Dispatch', 'Packaging and delivery of finished goods.', 1);

-- Insert Employees
INSERT INTO Employee (emp_name, emp_dept, emp_designation, dept_id) VALUES 
('John Doe', 'Planning', 'SR Engineer', 1),
('Jane Smith', 'Production', 'Engineer', 2),
('Mike Johnson', 'Quality', 'JR Engineer', 3),
('Sarah Brown', 'Dispatch', 'Engineer', 4);

-- Insert Job Allocations for Specific Manufacturing Flows
-- Helical Gear (Total Time: 6-10 hours)
INSERT INTO Job_Allocation (start_date, end_date, dept_id, priority, emp_id) VALUES 
(CURDATE(), DATE_ADD(CURDATE(), INTERVAL 1 DAY), 1, 'High', 1);

-- Valve Housing (Total Time: 3-5 hours)
INSERT INTO Job_Allocation (start_date, end_date, dept_id, priority, emp_id) VALUES 
(CURDATE(), CURDATE(), 2, 'Medium', 2);

-- Side Cover (Total Time: 1.5-2.5 hours)
INSERT INTO Job_Allocation (start_date, end_date, dept_id, priority, emp_id) VALUES 
(CURDATE(), CURDATE(), 3, 'Low', 3);

-- Insert Process Statuses
INSERT INTO Process_Status (process_id, update_id, status) VALUES 
(1, 'UP-001', 'In-Progress'),
(2, 'UP-002', 'Pending'),
(3, 'UP-003', 'Complete');

-- Insert Reports
INSERT INTO Report (process_id, dept_id, generated_status, completion_status) VALUES 
(1, 1, 'Active', '40%'),
(2, 2, 'Scheduled', '0%'),
(3, 3, 'Finalized', '100%');
