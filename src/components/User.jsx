import React from 'react'

const User = ({ name }) => {
  return (
    <div className="user-header">
      <h1>Welcome, {name}!</h1>
    </div>
  )
}

export default User
