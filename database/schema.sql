-- Database Schema for Manufacturing Process Allocation and Tracking System

CREATE DATABASE IF NOT EXISTS manufacturing_db;
USE manufacturing_db;

-- ADMIN Table
CREATE TABLE Admin (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- DEPARTMENT Table
CREATE TABLE Department (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name ENUM('Planning', 'Production', 'Quality', 'Dispatch') NOT NULL,
    dept_description TEXT,
    admin_id INT,
    FOREIGN KEY (admin_id) REFERENCES Admin(admin_id)
);

-- EMPLOYEE Table
CREATE TABLE Employee (
    emp_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_name VARCHAR(100) NOT NULL,
    emp_dept VARCHAR(100),
    emp_designation ENUM('JR Engineer', 'Engineer', 'SR Engineer') NOT NULL,
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);

-- JOB_ALLOCATION Table
CREATE TABLE Job_Allocation (
    process_id INT AUTO_INCREMENT PRIMARY KEY,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    dept_id INT,
    priority ENUM('High', 'Medium', 'Low') NOT NULL,
    emp_id INT,
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id),
    FOREIGN KEY (emp_id) REFERENCES Employee(emp_id)
);

-- PROCESS_STATUS Table
CREATE TABLE Process_Status (
    status_id INT AUTO_INCREMENT PRIMARY KEY,
    process_id INT,
    update_id VARCHAR(50),
    status ENUM('Pending', 'In-Progress', 'Complete') DEFAULT 'Pending',
    FOREIGN KEY (process_id) REFERENCES Job_Allocation(process_id)
);

-- REPORT Table
CREATE TABLE Report (
    report_id INT AUTO_INCREMENT PRIMARY KEY,
    process_id INT,
    dept_id INT,
    generated_status VARCHAR(50),
    completion_status VARCHAR(50),
    FOREIGN KEY (process_id) REFERENCES Job_Allocation(process_id),
    FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);
