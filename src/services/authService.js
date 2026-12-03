const dummyUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "Executive User",
    email: "executive@gmail.com",
    password: "exec123",
    role: "executive",
  },
  {
    id: 3,
    name: "Inside Sales User",
    email: "inside@gmail.com",
    password: "inside123",
    role: "inside-sales",
  },
  {
    id: 4,
    name: "Outside Sales User",
    email: "outside@gmail.com",
    password: "outside123",
    role: "outside-sales",
  },
];

export const loginUser = (email, password) => {
  const user = dummyUsers.find(
    (user) =>
      user.email === email && user.password === password
  );

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};