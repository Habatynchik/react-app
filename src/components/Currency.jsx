import React, {useState} from 'react'
import Crypto from "./Crypto";

function Currency() {
    const [inputValue, setInputValue] = useState(0);
    const [outputValue, setOutputValue] = useState(0);
    const [inputAmount, setInputAmount] = useState(0);

    let changeInput = (e) => setInputAmount(e.target.value);

    return (
        <div>
            <Crypto onChange={setInputValue} value={inputValue} type="input"/>
            <input value={inputAmount} onChange={changeInput} type="number"/>
            <Crypto onChange={setOutputValue} value={outputValue} type="output"/>
            <input value={inputAmount * inputValue / outputValue} type="number"/>
        </div>
    )
}

export default Currency
