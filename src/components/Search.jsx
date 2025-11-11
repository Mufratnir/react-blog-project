import React from 'react';
import Input from "./Input.jsx";

const Search = (props) => {
    return (
        <div>
            <Input width={props.width} placeholder={"Search..."}/>
        </div>
    );
};

export default Search;