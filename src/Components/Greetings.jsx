import React from 'react'
import { useState } from 'react'

const Greetings = ({pageTitle,name,address}) => {
    

    return(
        <div>
        <h2>Welcome to the {pageTitle} page!</h2>
        <h4>Greetings from: {name}</h4>
        <h4>Location: {address}</h4>
    </div>
    )

}

export default Greetings