import { apiRequest } from "../../services/api";

// Temporary compatibility functions for existing Executive pages.
// These use localStorage until each page is migrated to backend APIs.

const defaultEmployees = [];
const defaultCustomers = [];

function getData(key, initialData) {
  const stored = localStorage.getItem(key);

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return initialData;
    }
  }

  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
}

export function getEmployees() {
  return getData("executiveEmployees", defaultEmployees);
}

export function saveEmployees(data) {
  localStorage.setItem("executiveEmployees", JSON.stringify(data));
}

export function getCustomers() {
  return getData("executiveCustomers", defaultCustomers);
}

export function saveCustomers(data) {
  localStorage.setItem("executiveCustomers", JSON.stringify(data));
}

// Backend integration for Executive Dashboard data
export async function getExecutiveDashboardData() {
  const [employeeData, customerData, assignmentData] = await Promise.all([
    apiRequest("/employees/executive"),
    apiRequest("/customers"),
    apiRequest("/customer-assignments"),
  ]);

  const employees = (employeeData.employees || [])
    .filter(
      (employee) =>
        employee.role === "Inside Sales" || employee.role === "Outside Sales",
    )
    .map((employee) => ({
      id: employee._id,
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      position: employee.role,
    }));

  const assignedCustomerIds = new Set(
    (assignmentData.assignments || [])
      .filter((assignment) => assignment.assignmentType === "inside_sales")
      .map((assignment) =>
        String(assignment.customer?._id || assignment.customer),
      ),
  );

  const customers = (customerData.customers || []).map((customer) => ({
    id: customer._id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    property: customer.propertyType || "Not specified",
    assignedTo: assignedCustomerIds.has(String(customer._id)),
  }));

  return { employees, customers };
}
