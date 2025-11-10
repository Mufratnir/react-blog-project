
import {Link, useLocation} from "react-router-dom";

const NavLink = (props) => {

    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    return (
        <div>
            <Link
                to={props.pathName}
                className={`${
                    isActive(props.pathName)
                        ? 'bg-[var(--Black_800)] text-[var(--Green)]'
                        : 'bg-transparent text-[var(--White_400)]'
                } py-2.5 px-4 rounded-md transition-colors duration-300 delay-75 ease-in-out hover:bg-[var(--Black_800)] hover:text-[var(--Green)]`}
            >
                {props.title}
            </Link>
        </div>
    );
};

export default NavLink;