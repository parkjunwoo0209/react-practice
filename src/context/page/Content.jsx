import { useContext } from "react";
import MyContext from "../Context";

const Content = () => {
    const { theme } = useContext(MyContext);    
    return (
        <main className={theme === "dark" ? "bg-black text-white" : "bg-white"}>
            <p>My Content</p>
        </main>
    );
}

export default Content;
