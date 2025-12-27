import React from 'react'

const Squre = (props) => {
    return (
        <div onClick={props.onClick} style={{ border: "5px solid", height: "100px", width: "100px", display: "flex", justifyContent: "center", alignItems: "center" }} className="square" >
            <h5>{props.value}</h5>
        </div>
    )
}

export default Squre
