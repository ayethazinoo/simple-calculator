import React from 'react'
import './GrandChild.css'

const GrandChildOne = ({data}) => {
  return (
    <div>
      <span className='red'>Grand Child One | {data}</span>
    </div>
  )
}

export default GrandChildOne
