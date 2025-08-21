
import { useState,useEffect } from "react";
import './ToggleBtn.css';

export default function ToggleBtn() {
    const [isOn, setIsOn] = useState(false);

 useEffect(() => {
    document.body.style.backgroundColor = isOn ? " lab(36.2% -43.37 41.86)" : "red";
  }, [isOn]);


    return(
        <>
        <div className="section">
            <div className="outer-div" onClick={() => setIsOn(!isOn)}>
                 <button className={`${isOn ? "on" : "off"}`} >
                {isOn ? "ON" : "OFF"}
            </button>
            </div>
           
        </div>
        </>
    )
}