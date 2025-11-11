import React from 'react';
import {Link} from "react-router-dom";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

const Signup = () => {
    return (
        <>
            <div className={"w-dvw h-dvh flex flex-col justify-center items-center px-4"}>
                <div className={"bg-[var(--White_200)] p-5 border border-[var(--White_300)] rounded-xl flex flex-col gap-5 sm:p-10 "}>
                    <div className={"flex flex-col gap-3 justify-center items-center text-center"}>
                        <Link to={"/"}><img src={"/img/Icons.svg"} alt={""}/></Link>
                        <h3 className={"text-[var(--Black_900)]"}>Welcome to the ClickNews</h3>
                        <p className={"text-sm text-[var(--Black_700)]"}> Signup to continue.</p>
                    </div>
                    <form className={"flex flex-col gap-5 "}>
                        <div className={"flex flex-col gap-2 "}>
                            <label className={"text-sm text-[var(--Black_700)]"}> Name </label>
                            <Input placeholder={"Inter Your Name"} type={"text"} width={"w-full"}/>
                        </div>
                        <div className={"flex flex-col gap-2 "}>
                            <label className={"text-sm text-[var(--Black_700)]"}> Email </label>
                            <Input placeholder={"Inter Your Email"} type={"email"} width={"w-full"}/>
                        </div>
                        <div className={"flex flex-col gap-2 "}>
                            <label className={"text-sm text-[var(--Black_700)]"}> Password </label>
                            <Input placeholder={"Inter Your Password"} type={"Password"} width={"w-full"}/>
                        </div>
                        <Button title={"Login"}  width={"w-full"}/>
                    </form>
                    <p className={"text-sm text-[var(--Black_700)] text-center"}> Already have an account?  <Link to={"/Login"} className={"text-[var(--Black_900)] underline cursor-pointer "}>Login </Link ></p>
                </div>
            </div>
        </>
    );
};

export default Signup;