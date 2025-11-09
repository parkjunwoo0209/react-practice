import { useContext } from "react";
import MyContext from "../Context";

const Footer = () => {
    const { theme, setTheme } = useContext(MyContext);
    const onClickHandler = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }
    return (
        <footer className={theme === "dark" ? "bg-black text-white" : "bg-white"}>
            <p>My Footer</p>
            <button onClick={onClickHandler}>Toggle Theme</button>
            {/* {console.log("Footer Theme:", theme)} */}
        </footer>
    );
}

export default Footer;
