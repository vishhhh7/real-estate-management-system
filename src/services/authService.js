import { apiRequest } from "./api";

const ROLE_MAP = {
  Admin: "admin",
  Executive: "executive",
  "Inside Sales": "inside-sales",
  "Outside Sales": "outside-sales",
};

export const loginUser = async (email, password) => {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  const role = ROLE_MAP[data.user?.role];

  if (!data.token || !data.user || !role) {
    throw new Error("Invalid login response from server.");
  }

  return {
    token: data.token,
    user: {
      id: data.user.id,
      name: data.user.name,
      email: data.user.email,
      role,
    },
  };
};
