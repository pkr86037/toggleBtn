import { useState } from "react";


export default function App() { 
   const [inputValue, setInputValue] = useState("");
  return(
    <>
    <InputText  inputValue={inputValue} setInputValue={setInputValue} />
    <DisplayText inputValue={inputValue} setInputValue={setInputValue} />
    </>
  )
}


const InputText = ({inputValue,setInputValue}) => {
  return (
    <input type="text" placeholder="Type something..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
  );
}

const DisplayText = ({inputValue}) => {
  return (
    <h1>Displaying here:-{inputValue}</h1>
  );
}