import React, { useState, useEffect, useRef } from "react";
import {Link} from "react-router-dom";

const Profile = (props) => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Toggle dropdown
    const toggleDropdown = () => setOpen((prev) => !prev);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div className={`relative w-max mx-auto ${props.class}`}  ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="flex  gap-4  px-4 py-2.5 bg-[var(--Black_800)] rounded-md text-[var(--Black_500)] cursor-pointer"
            >
                John Doe
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3 fill-slate-400 inline ml-3"
                    viewBox="0 0 24 24"
                >
                    <path
                        fillRule="evenodd"
                        d="M11.99997 18.1669a2.38 2.38 0 0 1-1.68266-.69733l-9.52-9.52a2.38 2.38 0 1 1 3.36532-3.36532l7.83734 7.83734 7.83734-7.83734a2.38 2.38 0 1 1 3.36532 3.36532l-9.52 9.52a2.38 2.38 0 0 1-1.68266.69734z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {open && (
                <div className="absolute right-0 top-[40px] shadow-md  bg-[var(--Black_800)] p-2 mt-2 z-[1000] min-w-full w-56 rounded-2xl max-h-96 overflow-auto">
                    <Link to={"*"} className=" w-full block py-2.5 px-4 hover:bg-[var(--Black_900)] hover:text-[var(--White_200)] rounded-lg text-[var(--Black_500)] font-medium text-sm cursor-pointer ">
                        Profile
                    </Link>
                    <div  className="py-2.5 px-4  hover:bg-[var(--Black_900)] hover:text-[var(--White_200)]  rounded-lg text-[var(--Black_500)] font-medium text-sm cursor-pointer">
                        Sign out
                    </div>

                </div>
            )}
        </div>
    );
};

export default Profile;