import Image from "next/image";
import Login from "./login/page";
import SignUp from "./signup/page";

export default function Home() {
  return (
    <>
      <Login />
      <SignUp />
    </>
  );
}
