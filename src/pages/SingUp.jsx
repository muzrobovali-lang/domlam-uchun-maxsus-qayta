import { useEffect } from "react";
import AuthIcon from "../assets/Auth-icon.svg";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
const SingUp = () => {
  useEffect(() => {
    document.body.style.background = "none";
  }, []);
  return (
    <div className="flex h-screen">
      <div className="w-[50%] bg-[#C9AC8CED]">
        <div className="flex h-full justify-center">
          <img width={500} height={500} src={AuthIcon} alt="" />
        </div>
      </div>
      <div className="w-[50%] p-[75px_134px] ">
        <div className="w-82.5">
          <h1 className="font-black text-4xl pb-4">Sing up</h1>
          <span className="font-roboto font-normal">
            Already have an account?{" "}
            <Link className="text-blue-400" to={"/sing-in"}>
              Sign in
            </Link>
          </span>
          <form action="" className="flex flex-col gap-4 pt-6.25">
            <Input placeholder={"First name"} />
            <Input placeholder={"Last name"} />
            <Input placeholder={"Phone"} />
            <Input placeholder={"Email"} />
            <Input placeholder={"Password"} />

            <Button children={"Next step"} className={"w-83 mt-8 text-white"} />
          </form>
        </div>
      </div>
    </div>
  );
};

export default SingUp;
