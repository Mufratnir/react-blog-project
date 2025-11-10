import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const SocialIcon = (props) => {
    return (
        <div>
            <a href={props.url} target="_blank" rel="noopener noreferrer" className={"bg-[var(--Black_800)] rounded-full p-2 "}>
                <FontAwesomeIcon icon={props.icon}  className={"text-[var(--White_400)]"}/>
            </a>
        </div>
    );
};

export default SocialIcon;