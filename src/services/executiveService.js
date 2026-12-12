import { apiRequest } from "./api";

// Get all employees
export function fetchEmployees() {
  return apiRequest("/employees");
}

// Add employee
export function createEmployee(employeeData) {
  return apiRequest("/employees", {
    method: "POST",
    body: JSON.stringify(employeeData),
  });
}

// Get all customers
export function fetchCustomers() {
  return apiRequest("/customers");
}

// Add customer
export function createCustomer(customerData) {
  return apiRequest("/customers", {
    method: "POST",
    body: JSON.stringify(customerData),
  });
}

// Assign customer
export function assignCustomer(assignmentData) {
  return apiRequest("/customers/assign", {
    method: "POST",
    body: JSON.stringify(assignmentData),
  });
}
