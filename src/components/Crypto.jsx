import React, {useEffect, useState} from 'react'
import PropTypes from 'prop-types'

const URL = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json"

function Crypto(props) {
    const [data, setData] = useState([]);

    let handleChange = (e) => {
        props.onChange(e.target.value);
    }

    useEffect( () => {
        let fetchData = async () => {
            let data = await fetch(URL).then(res => res.json())
            console.log(data)
            setData(() => data);
        }
        fetchData();
    }, []);

    return (
        <select className={props.type} value={props.value} onChange={handleChange}>
            {data.map(e => <option value={e.rate} >{e.txt}</option>)}
        </select>
    )
}

Crypto.propTypes = {
    type: PropTypes.string,
    onChange: PropTypes.any,
    value: PropTypes.any,
}

export default Crypto
