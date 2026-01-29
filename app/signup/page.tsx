import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "signup",
  description: "user signup to get access of the page",
};

export default function SignUp() {
  return (
    <div>
      <div>
        <label>Enter Your Name:</label>
        <input type="text" />
      </div>
      <div>
        <label>Enter Your Email:</label>
        <input type="email" />
      </div>
      <div>
        <label>Enter Your Password:</label>
        <input type="password" />
      </div>
      <div>
        <label>Confirm Password</label>
        <input type="password" />
      </div>
    </div>
  );
}
