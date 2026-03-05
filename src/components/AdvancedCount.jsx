import {useState, useEffect, useCallback} from "react";

function AdvancedCount() {
const [count, setCount] = useState(() =>{
    const saved = localStorage.getItem("myCount");
    const val = Number(saved);
    return Number.isFinite(val) ? val : 0;
});
const stepReference = useRef(step);
const [step, setStep] = useState(1);
const [history, setHistory] = useState([count]);


const [isSaving, setIsSaving] = useState(false);
const [saved, setSaved] = useState(false);




const addIncrement = useCallback (() => {

   
        const aValue = count + step;
    
    setIsSaving(true);
    setSaved(false);
    
    setCount(aValue);
    setHistory(prev => [...prev, aValue])
    
    
    // setCount(prev => {
    //     const aValue = prev + step;
    //     setHistory (el => [...el, aValue]);
    //     return aValue;
    // });

}, [count, step]);

const  addDecrement = useCallback( () => {
    const aValue = count - step;
    setCount(aValue);
    setHistory(prev => [...prev, aValue])

    // setCount(prev => {
    //     const aValue = prev - step;
    //     setHistory (el => [...el, aValue]);
    //     return aValue;
    // });
}, [count, step]);


function reset() {
    setCount(0);
    setHistory([0]);
}

useEffect(() => {
const timer = setTimeout(() => {
    localStorage.setItem("myCount", count);
    localStorage.setItem("myHistory", JSON.stringify(history));
    setIsSaving(false);
    setSaved(true);
    }, 890);
   return ()=> clearTimeout (timer);
}, [count]) 

useEffect(() => {
    stepReference.current = step;
}, [step]);

useEffect (() => {
    const handleKeyDown = (e) => {
        if (e.key === "ArrowUp") {
            setCount(prev => {
                const newValue = prev -stepReference.current;
                setHistory(prev => [...prev, newValue]);
                return newValue;
            })
        } 
         if (e.key === "ArrowDown"){
            setCount(prev => {
                const newValue = prev +stepReference.current;
                setHistory(prev => [...prev, newValue]);
                return newValue;
            })
        }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () =>{
        document.removeEventListener("keydown", handleKeyDown);
    };

},[])

    return (
        <div>
            <h2>Counter</h2>
            <div style={{fontSize : "2em", textAlign: "center", margin: "20px 0px"
            }}>Current Count: {count}</div>
            <div> 
            <button onClick={addIncrement}>Increment</button>
            <button onClick={addDecrement}>Decrement</button>
            <button style ={{background : "rgb(244, 67, 54)", color : "white"}} onClick={reset}>Reset</button> 
            </div>
            <div style={{marginBottom: "20px", textAlign: "center"}}><label htmlFor="stepInput">Step Value :</label>
            <input  id="stepInput" min="1" style={{padding : "8px", width: "80px", border: "none"}}  type="number" value={step} onChange={(e) => {setStep(Number(e.target.value))}} />
            </div>

            {isSaving && (
                <h5 style={{color:"orange"}}> Saving to localStorage...</h5>
            )}

            {saved && !isSaving && (
                <h5 style={{color: "green"}}>Changes saved.</h5>
            )}
            
            <h4>Changes saved {step}</h4>  
            <h4>Count History:</h4>
            <ul style={{paddingLeft:0, listStyleType: "none"}}> {history.map((value, index) =>
            (<li key={index}>{value}</li>))}
            </ul>
            
        </div>
    )
}

export default AdvancedCount