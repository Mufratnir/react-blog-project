import React from 'react';
import Input from "./Input.jsx";

const Search = (props) => {
    return (
        <div>
            <Input width={props.width} placeholder={"Search..."} type={"text"}/>
        </div>
    );
};

export default Search;