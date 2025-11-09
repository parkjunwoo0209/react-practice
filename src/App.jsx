import MyContext from "./context/Context"
import Page from "./context/page/Page";
import { useState } from "react";

function App() {
  // context로 전역 상태 관리
  // context의 초기값을 null로 설정했기에 최상위 컴포넌트에서 값을 설정해줘야 한다.
  // theme과 setTheme을 같이 넘겨서 하위 컴포넌트에서 테마를 변경할 수 있도록 한다.
  const [theme, setTheme] = useState("light");
  return (
    <MyContext.Provider value={{ theme, setTheme }}>
      <Page />
    </MyContext.Provider>
  )
}

export default App
