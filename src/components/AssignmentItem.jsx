import React from 'react'

const Assignment = ({ name, time, onDel }) => {
  return (
    <div className="item">
      <div>
        <b style={{ color: '#6366f1' }}>{name}</b> 
        <span style={{ marginLeft: '10px', fontSize: '14px' }}>⏰ {time}</span>
      </div>
      <button className="del-btn" onClick={onDel}>Delete</button>
    </div>
  )
}

export default Assignment