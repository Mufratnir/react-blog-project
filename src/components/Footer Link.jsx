import React from 'react';
import {Link} from "react-router-dom";

const FooterLink = (props) => {
    return (
        <div>
            <Link to={props.url} className={"text-sm text-[var(--White_400)]"}>{props.title}</Link>
        </div>
    );
};

export default FooterLink;