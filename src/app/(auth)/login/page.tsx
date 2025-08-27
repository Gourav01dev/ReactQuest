import { Metadata } from "next";
import Login from "../../../pages/login/login";

export const metadata: Metadata = {
  title: "Login - React Quest",
  description: "Login to your account on React Quest",
};

const Page = () => {
  return <Login />;
};

export default Page;
