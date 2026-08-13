/* eslint-disable eqeqeq */
import React , {useContext} from 'react'
import GrandChildOne from './GrandChildOne'
import ThemeContext from '../context/ThemeContext'

const ChildOne = ({title}) => {
  let contextData = useContext(ThemeContext)  
  return (
    <div className={contextData == 'dark' ? 'bg-dark' : 'bg-white'}>
      Child One |
      <GrandChildOne data ={title}/>
    </div>
  )
}

export default ChildOne
