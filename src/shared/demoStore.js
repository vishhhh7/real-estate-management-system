const DEFAULT_EMPLOYEES = [
  {
    id: "e1",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    position: "Inside Sales",
    status: "Active",
  },
  {
    id: "e2",
    name: "Priya Patil",
    email: "priya@example.com",
    phone: "9876543211",
    position: "Outside Sales",
    status: "Active",
  },
  {
    id: "e3",
    name: "Amit Joshi",
    email: "amit@example.com",
    phone: "9876543212",
    position: "Inside Sales",
    status: "Active",
  },
];

const DEFAULT_CUSTOMERS = [
  {
    id: "c1",
    name: "Sneha Kulkarni",
    phone: "9876501234",
    email: "sneha@example.com",
    status: "Interested",
    assignedInside: "e1",
    assignedOutside: "e2",
    property: "2 BHK Apartment",
    visitDate: "2026-12-15",
    outcome: "Pending",
  },
  {
    id: "c2",
    name: "Rohan Deshmukh",
    phone: "9876501235",
    email: "rohan@example.com",
    status: "New",
    assignedInside: "e3",
    assignedOutside: "",
    property: "Commercial Office",
    visitDate: "",
    outcome: "Pending",
  },
  {
    id: "c3",
    name: "Neha Shah",
    phone: "9876501236",
    email: "neha@example.com",
    status: "Not Interested",
    assignedInside: "e1",
    assignedOutside: "",
    property: "1 BHK Apartment",
    visitDate: "",
    outcome: "Closed",
  },
];

function readStore(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function getEmployees() {
  return readStore("re_employees", DEFAULT_EMPLOYEES);
}

export function saveEmployees(data) {
  localStorage.setItem("re_employees", JSON.stringify(data));
}

export function getCustomers() {
  return readStore("re_customers", DEFAULT_CUSTOMERS);
}

export function saveCustomers(data) {
  localStorage.setItem("re_customers", JSON.stringify(data));
}

export function getAttendance() {
  return readStore("re_attendance", [
    {
      id: 1,
      employee: "Rahul Sharma",
      date: "2026-12-12",
      login: "09:30 AM",
      logout: "06:15 PM",
      status: "Present",
    },
    {
      id: 2,
      employee: "Priya Patil",
      date: "2026-12-12",
      login: "09:45 AM",
      logout: "--",
      status: "Present",
    },
  ]);
}

export function getCurrentUser() {
  return readStore("user", null);
}
