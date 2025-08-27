import Register from "@/pages/register/register";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regidster - React Quest",
  description: "Register your account on React Quest",
};

const register = () => {
  return <Register />;
};

export default register;
