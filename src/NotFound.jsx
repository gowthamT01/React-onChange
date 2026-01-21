import React from 'react'
import {Link} from 'react-router-dom'

function NotFound() {
  return (
    <div>
      <h1> Error 404 Page not Fount</h1>
    <Link className="btn btn-primary" to="/" >Home</Link>
 <Link className="btn btn-info" to="/login">Login</Link>
 <Link className='btn btn-danger' to='/Counter'>Counter</Link>
    </div>
  )
}

export default NotFound
