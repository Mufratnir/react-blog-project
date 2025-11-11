import React from 'react';
import {Link} from "react-router-dom";

const Button = (props) => {
    return (
        <Link to={props.to}>
            <button className={`px-4 py-2.5 bg-[var(--Green)] rounded-md  transition-colors duration-300 ease-in-out delay-75 hover:bg-[var(--White_300)]  cursor-pointer ${props.width}`} > {props.title}</button>
        </Link>
    );
};

export default Button;