import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const Errorpage = () => {
    const error = useRouteError()
  return (
    <>
      <h1>Oops! an error occurred..</h1>
      {error && <p>{error.data}</p> }
      <NavLink to='/'> <button>  Go Back To Home </button></NavLink>
    </>
  )
}

export default Errorpage
