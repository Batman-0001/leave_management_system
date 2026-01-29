import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "login",
  description: "login to access the page",
};

export default function Login() {
  return (
    <div>
      <div>
        <label>Enter Your Email:</label>
        <input type="email" />
      </div>
      <div>
        <label>Enter Your Password:</label>
        <input type="password" />
      </div>
    </div>
  );
}
