import { useContext } from "react";
import MyContext from "./Context";
import { useState } from "react";

// context와 state를 같이 사용하기
// context로 전역 상태를 관리하고, 컴포넌트 내부에서 state로 상태를 관리하는 패턴
// 버튼을 클릭할 때마다 context 값을 변경하는 예제
const Button = () => {
    const contextValue = useContext(MyContext);
    const [value, setValue] = useState(contextValue);
    const clickHandler = () => {
        setValue(value === "dark" ? "light" : "dark");
    }
    console.log("Context Value:", value);
    return (
        <button 
        onClick={clickHandler} 
        className={value === "dark" ? "bg-black text-white" : "bg-white"}>Click Me</button>
    )
}

export default Button;
