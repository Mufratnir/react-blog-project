import React from 'react';

const Button = (props) => {
    return (
        <div>
            <button className={"px-4 py-2.5 bg-[var(--Green)] rounded-md  transition-colors duration-300 ease-in-out delay-75 hover:bg-[var(--White_300)]  cursor-pointer"}>{props.title}</button>
        </div>
    );
};

export default Button;