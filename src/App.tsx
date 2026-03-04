import { useState, useEffect } from "react";
import axios from "axios";

import Timer from "./components/Timer/Timer";
import Sidebar from "./components/Sidebar/Sidebar";

import type { Character } from "./types/character";

function App() {
  // const [characters, setCharacters] = useState<Character[]>([]);
  const [character, setCharacter] = useState<Character | null>(null);
  const [counter, setCounter] = useState<number>(() => {
    const value = localStorage.getItem("my-counter");

    if (value === null) {
      return 1;
    }

    return JSON.parse(value) as number;
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // useEffect(() => {
  //   axios.get<Character[]>("https://swapi.info/api/people")
  //     .then(({ data }) => setCharacters(data))
  //     .catch(error => console.error(error));
  // }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data } = await axios.get<Character>(
          `https://swapi.info/api/people/${counter}`,
        );

        setCharacter(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchData();
  }, [counter]);

  useEffect(() => {
    localStorage.setItem("my-counter", JSON.stringify(counter));
  }, [counter]);

  return (
    <div>
      <h1>Effects</h1>

      {/* <div>
        <button
          disabled={counter === 1}
          onClick={() =>
            setCounter((prevCounter) =>
              prevCounter === 1 ? 1 : prevCounter - 1,
            )
          }
        >
          -
        </button>
        <span>{counter}</span>
        <button onClick={() => setCounter((prevCounter) => prevCounter + 1)}>
          +
        </button>
        <button onClick={() => setCounter(1)}>Reset</button>
      </div>

      <pre>{JSON.stringify(character, null, 2)}</pre> */}

      <Timer />

      <button onClick={() => setIsSidebarOpen(true)}>Open sidebar</button>

      {isSidebarOpen && <Sidebar onClose={() => setIsSidebarOpen(false)} />}
    </div>
  );
}

export default App;
