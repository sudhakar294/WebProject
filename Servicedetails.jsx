import React from 'react'
import { useLocation } from 'react-router-dom'

function Servicedetails() {
     const data = useLocation()
  return (
    <div className='container'>
        <h2> {data.state.title}</h2>
        <p> {data.state.body}</p>
    </div>
  )
}

export default Servicedetails