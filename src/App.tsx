import { useState } from "react";

import ClickButton from "./components/ClickButton/ClickButton";
import CountDisplay from "./components/CountDisplay/CountDisplay";
import TagManager from "./components/TagManager/TagManager";

function App() {
  const [counter, setCounter] = useState<number>(0);

  // const handleContextMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   event.preventDefault();
  // }

  // const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  //   console.log("Mouse position: ", event.clientX, ",", event.clientY);
  // }

  // return (<>
  //   <ClickButton onPress={handleClick} onContextMenu={handleContextMenu} />
  //   <ClickButton onPress={handleClick} onContextMenu={handleContextMenu} />
  //   <ClickButton onPress={handleClick} onContextMenu={handleContextMenu} />
  //   <ClickButton onPress={handleClick} onContextMenu={handleContextMenu} />
  // </>
  // );

  const handleDecrement = () => {
    setCounter((prevCounter) => (prevCounter === 0 ? 0 : prevCounter - 1));
  };

  const handleIncrement = () => {
    setCounter((prevCounter) => prevCounter + 1);
  };

  return (
    <>
      <ClickButton onPress={handleDecrement}> - </ClickButton>
      <CountDisplay count={counter} />
      <ClickButton onPress={handleIncrement}> + </ClickButton>

      <TagManager />
    </>
  );
}

export default App;
