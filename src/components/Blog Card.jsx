import React from 'react';

const BlogCard = () => {
    return (
        <>
            <div className={"p-4 w-full bg-[var(--White_200)] border border-[var(--White_300)] rounded-xl flex flex-col gap-4"}>
                <div className={"w-full "}>
                    <img src={"https://cdn.prod.website-files.com/66542b7a831a6af832a6f4dd/6657244c038d49d6270a1abd_aman.png"} alt="" className={"w-full"}/>
                </div>
                <div className={"w-full flex flex-col gap-5"}>
                    <h6 className={"text-[var(--Black_900)]"}>Total smartphone ban may be needed to protect children, MPs warn</h6>
                    <div className={"w-full flex flex-wrap justify-between gap-[10px]"}>
                        <div className={" flex flex-wrap gap-[10px]"}>
                            <div
                                className={"py-1 px-4 bg-white rounded-4xl shadow-[inset_0_-1px_4px_rgba(0,0,0,0.15)] text-[12px] flex justify-center items-center text-[var(--Black_700)]"}>Kathryn
                                Murphy
                            </div>
                            <div
                                className={"py-1 px-4 bg-white rounded-4xl shadow-[inset_0_-1px_4px_rgba(0,0,0,0.15)] text-[12px] flex justify-center items-center text-[var(--Black_700)]"}>25
                                May 2024
                            </div>
                        </div>
                        <span className="material-symbols-outlined  cursor-pointer ">
                                    favorite
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BlogCard;