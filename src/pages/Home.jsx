import React from 'react';
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import BlogCard from "../components/Blog Card.jsx";
import Search from "../components/Search.jsx";

const Home = () => {
    return (
        <div >
            <Nav/>
            <div className={"pt-16 pb-10 px-4 sm:pt-20 sm:pb-12 lg:pt-[100px] lg:pb-20 "}>
                <div className={"w-full max-w-[1200px] mx-auto flex flex-col gap-12"}>
                    <div className={"flex flex-col items-center justify-center gap-4"}>
                        <h2 className={"text-[var(--Black_900)]"}>All Blog</h2>
                        <Search width={"w-[300px]"}/>
                    </div>
                    <div className={"grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3  lg:gap-4"}>
                        <BlogCard/>
                        <BlogCard/>
                        <BlogCard/>
                        <BlogCard/>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
};

export default Home;