import React from 'react';

const Input = (props) => {
    return (
        <>
            <input className={`bg-[var(--White_300)] border border-[var(--White_400)] px-5 py-[9px] h-10 text-sm placeholder:text-[var(--Black_500)] focus:outline focus:outline-[var(--Black_900)] rounded-sm ${props.width} `}
                   placeholder={props.placeholder}
                   onChange={props.onChange}
                   value={props.value}
                   type={props.type}
                   required
            />
        </>
    );
};

export default Input;