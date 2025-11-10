import React, { useState } from "react";
import {Link, useLocation} from "react-router-dom";
import Button from "./Button.jsx";

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div>
            <nav className="bg-[var(--Black_900)] flex items-center justify-center relative">
                <div className="w-full max-w-[1200px] flex flex-col items-center justify-between p-4 md:flex-row">


                    <div className="w-full flex items-center justify-between md:w-fit">
                        <Link to="/">
                            <img src="/img/Logo.svg" alt="Logo" />
                        </Link>


                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="text-white md:hidden"
                            aria-controls="navbar-default"
                            aria-expanded={isOpen}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isOpen ? (

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>


                    <div
                        className={`${isOpen ? "flex" : "hidden"} flex-col absolute w-full top-[39px] bg-[var(--Black_900)] md:relative md:top-0 md:flex md:flex-row md:items-center md:justify-between w-full mt-4 md:mt-0`}
                    >

                        <div className="flex flex-col md:flex-row md:gap-6 text-center text-white w-full md:justify-center">
                            <Link  to={"/"} className={` ${isActive("/") ? 'bg-[var(--Black_800)] text-[var(--Green)]' : 'bg-transparent  text-[var(--White_400)]'} py-2.5 px-4 rounded-md  transition-colors duration-300 delay-75 ease-in-out hover:bg-[var(--Black_800)] hover:text-[var(--Green)]`}>Home</Link>
                            <Link to="/Login" className={` ${isActive("/Login") ? 'bg-[var(--Black_800)] text-[var(--Green)]' : 'bg-transparent  text-[var(--White_400)]'} py-2.5 px-4 rounded-md  transition-colors duration-300 delay-75 ease-in-out hover:bg-[var(--Black_800)] hover:text-[var(--Green)]`}>Login</Link>
                            <Link to="/Signup" className={` ${isActive("/Signup") ? 'bg-[var(--Black_800)] text-[var(--Green)]' : 'bg-transparent  text-[var(--White_400)]'} py-2.5 px-4 rounded-md  transition-colors duration-300 delay-75 ease-in-out hover:bg-[var(--Black_800)] hover:text-[var(--Green)]`}>Signup</Link>
                        </div>


                        <div className="mt-4 md:mt-0 md:ml-auto">
                            <Link to="/*">
                                <Button title="Contact" />
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Nav;