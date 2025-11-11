import React from 'react';
import {faFacebookF, faXTwitter, faLinkedinIn, faInstagram} from '@fortawesome/free-brands-svg-icons';
import SocialIcon from "./Social Icon.jsx";
import {Link} from "react-router-dom";
import FooterLink from "./Footer Link.jsx";

const Footer = () => {
    return (
        <>
            <div className={"bg-[var(--Black_900)] px-4 py-8 md:px-6 md:pt-20 md:pb-10"}>
                    <div className={"w-full flex flex-col gap-9 md:max-w-[1200px] md:mx-auto"}>
                        <div className={"flex flex-col gap-6 md:flex-row md:justify-between"}>
                            <Link to={"/"}><img src="/img/Logo.svg" alt="Logo" /></Link>
                            <div className={"flex flex-wrap gap-4"}>
                            <FooterLink title={"Contact Us"} url={"/*"} />
                            <FooterLink title={"Terms of Use"} url={"/*"} />
                            <FooterLink title={"Advertise with Us"} url={"/*"} />
                            <FooterLink title={"Blogar Store"} url={"/*"} />
                            </div>
                        </div>
                        <div className={"w-full h-[1px] bg-[var(--Black_800)] "}/>
                        <div  className={"flex flex-col items-start gap-6 md:flex-row-reverse items-center md:justify-between"}>
                            <div className={"flex flex-col gap-4"}>
                            <h6 className={"text-[var(--White_300)]"} >Follow Us</h6>
                            <div className="flex  gap-2">
                                <SocialIcon icon={faFacebookF} url={"https://www.facebook.com"} />
                                <SocialIcon icon={faXTwitter} url={"https://x.com/home"} />
                                <SocialIcon icon={faLinkedinIn} url={"https://www.linkedin.com/feed/"} />
                                <SocialIcon icon={faInstagram} url={"https://www.instagram.com/"} />
                            </div>
                         </div>
                            <div className={ "text-[var(--White_400)] text-sm" }>Copyright © CloudAce | Designed by <a href={"https://webocean.io/"}  target="_blank" className={ "underline text-[var(--White)]" }>WebOcean</a> - Powered by <a href={"http://webflow.com/"}  target="_blank" className={ "underline text-[var(--White)]" }>Webflow</a></div>
                        </div>
                    </div>
            </div>
        </>
    );
};

export default Footer;