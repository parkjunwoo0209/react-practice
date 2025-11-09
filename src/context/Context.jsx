// useContext는 prop drilling을 방지하기 위해 사용된다.
// 전역 상태관리

import { createContext } from "react";

const MyContext = createContext(null); // 기본값 설정

export default MyContext;