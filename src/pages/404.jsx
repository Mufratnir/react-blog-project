import React from 'react';
import Button from "../components/Button.jsx";

const NotFound
= () => {
    return (
        <>
            <div className={"w-dvw h-dvh flex items-center justify-center"}>
                <div className={"flex flex-col items-center justify-center gap-8 py-[120px] w-[791px] bg-[var(--White_200)] rounded-xl"}>
                    <img src="/img/404.svg" alt="" />
                    <h2>Page Not Found </h2>
                    <Button title=" Go Home "  to={"/"}/>
                </div>
            </div>
        </>
    );
};

export default NotFound;