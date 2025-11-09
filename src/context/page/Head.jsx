import { useContext } from "react";
import MyContext from "../Context";

const Head = () => {
    const { theme } = useContext(MyContext);
    return (
        <header className={theme === "dark" ? "bg-black text-white" : "bg-white"}>
            <h1>My Header</h1>
            {console.log("Header Theme:", theme)}
        </header>
    );
}

export default Head;
