import Container from "./components/Container";
import Input from "./components/Input";
import Items from "./components/Items";
import "./App.css";
import { useState } from "react";


function App() {
  let array = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  let [value, setValue] = useState("")
  function handleClick(event){
    if(event.target.innerHTML == "C"){
      setValue("")
    }
    else if(event.target.innerHTML == "="){
      setValue(eval(value))
    }
    else{
      let newValue = event.target.innerHTML;
      let listItem = value += newValue;
      setValue(listItem)
    }
  }

  return (
    <Container>
      <Input value={value}/>
      <Items handleClick={handleClick} data={array} />
    </Container>
  );
}

export default App;
