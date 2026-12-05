const employees = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    phone: "9876543210",
    position: "Inside Sales",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "9876543211",
    position: "Inside Sales",
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    phone: "9876543212",
    position: "Outside Sales",
  },
];

const customers = [
  {
    id: 101,
    name: "Sneha Kulkarni",
    email: "sneha@gmail.com",
    phone: "9123456789",
    property: "2 BHK Apartment",
    assignedTo: "",
  },
  {
    id: 102,
    name: "Rohit Joshi",
    email: "rohit@gmail.com",
    phone: "9234567890",
    property: "3 BHK Apartment",
    assignedTo: "",
  },
  {
    id: 103,
    name: "Neha Shah",
    email: "neha@gmail.com",
    phone: "9345678901",
    property: "Commercial Property",
    assignedTo: "",
  },
];

function getData(key, initialData) {
  const stored = localStorage.getItem(key);

  if (stored) {
    return JSON.parse(stored);
  }

  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
}

export function getEmployees() {
  return getData("executiveEmployees", employees);
}

export function saveEmployees(data) {
  localStorage.setItem("executiveEmployees", JSON.stringify(data));
}

export function getCustomers() {
  return getData("executiveCustomers", customers);
}

export function saveCustomers(data) {
  localStorage.setItem("executiveCustomers", JSON.stringify(data));
}
