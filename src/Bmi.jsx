import { useRef } from 'react';
import { useState } from 'react';

function BmiText({Bmi}){
    if(Bmi<18.5) return (<><h1>Underwiegth</h1>
        <img src="/underman.png" width={200} alt="underweight"/>
        </>
    );
    if(Bmi>30) return (<>(<h1>Overweight</h1>
    <img src="/overman.png" width={200} alt="underweight"/>
        </>);
    return (<><h1>Normal</h1>
    <img src="/normal.png" width={200} alt="underweight"/>
        </>);
}


export default function Bmi() {
    const W_inputRef = useRef(null);
    const H_inputRef = useRef(null);
    const [bmi, setBmi] = useState(0.);
    function calculateBmi() {
        let w = parseFloat(W_inputRef.current.value);
        let h = parseFloat(H_inputRef.current.value)/100;
        setBmi(w/(h*h));
        alert(bmi);
    }

    return (
        <>
            W: <input ref={W_inputRef} /> kg.<br/>
            H: <input ref={H_inputRef} /> cm.<br/>

            <button onClick={calculateBmi}>Calculate</button><br/>
            Bmi: {bmi.toFixed(2)}
            <BmiText Bmi={bmi}/>
        </>
    )};