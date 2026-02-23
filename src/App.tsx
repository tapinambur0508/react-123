import CatInfo from "./components/CatInfo/CatInfo";

import CATS from "./cats.json";

function App() {
  // return <input />; // <input></input>

  // const username: string = "Mary";

  // // React.Fragment
  // return (
  //   <>
  //     <h1>Hello, {username.toUpperCase()}</h1>
  //     <p>Welcome to lesson about React</p>
  //   </>
  // )

  return (
    <>
      <h1>Cat shelf</h1>
      {/* <CatInfo name="Mr. Whiskerson" age={3} image="https://cataas.com/cat/says/Hello" />
      <CatInfo name="Sir Pounce-a-lot" age={5} image="https://cataas.com/cat/says/Meow" />
      <CatInfo name="Meowzilla" age={2} image="https://cataas.com/cat/says/Roar" /> */}
      {/* {CATS.length > 0 && CATS.map(cat => <CatInfo key={cat.id} cat={cat} />)} */}
      {CATS.length > 0 ? (
        CATS.map((cat) => <CatInfo key={cat.id} cat={cat} />)
      ) : (
        <p>No cats found:(</p>
      )}
      {false} {/* No rendering */}
      {null} {/* No rendering */}
      {undefined} {/* No rendering */}
    </>
  );
}

export default App;
