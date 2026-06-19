import { makeVar } from "@apollo/client";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export const userVar = makeVar<User | null>(null);
export const cartCountVar = makeVar<number>(0);

export const setAuth = (user: User) => {
  userVar(user);
};

export const clearAuth = () => {
  userVar(null);
};
