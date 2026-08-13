// import React, {useRef} from 'react'
import React, {useState} from 'react'
// import { useRef } from 'react';
import './App.css'

const App = () => {
  const [ name , setName ] = useState('')
  const [ email , setEmail ] = useState('')
  const [ message , setMessage ] = useState('')
  const [ language , setLanguage ] = useState('')
  const [ active , setActive ] = useState(false)


  const programLanguage = [ 'Java' , 'PHP' , 'C#', 'C++', 'Python'];
  
  const submitEvent = ()=>{
    const data = {
      name : name,
      email : email,
      message : message,
      language : language,
      active : active
    }
    console.log(data);
    
  }
  

  return (
    <div className='form-container'>
      <form>
        <div className="form-group">
          <input type="text"  className='user-name' placeholder='Enter your name....' onChange={ (e)=> setName(e.target.value) }/>
        </div> 
        <div className="form-group">
          <input type="text"  className='user-email' placeholder='Enter your email....' onChange={ (e)=> setEmail(e.target.value) } />
        </div> 
        <div className="form-group">
          <textarea className='user-message'  rows='10' placeholder='Enter your message.....' onChange={ (e)=> setMessage(e.target.value) }></textarea>
        </div> 
        <div className="form-group">
          <select className='user-option' onChange={ (e)=> setLanguage(e.target.value) }>
            {
              programLanguage.map((item,index) => <option key={index} value={item}>{item}</option>)
            }
          </select>
        </div>
        <div className="form-group">
          <input type="checkbox" className='user-checkbox' onChange={(e)=> setActive(!active)} value={active}/>I accep all terms
        </div>
        <div className="form-group">
          <button className='btn-create' type='button' onClick={ ()=> submitEvent() }>Create</button>
        </div>         
      </form>      
    </div>
  )
}

export default App
