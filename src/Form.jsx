import React, {useRef} from 'react'
// import { useRef } from 'react';
import './App.css'

const App = () => {
  const name = useRef();
  const email = useRef();
  const message = useRef();

  const userInputReceiver = ()=>{
    const data ={
      userName : name.current.value ,
      userEmail : email.current.value ,
      userMessage : message.current.value 
    }
    name.current.value = '';
    email.current.value = '';
    message.current.value = '';
    console.log(data);   
  }

  const changeToRed = ()=>{
    // name.current.style.border = '1px solid red'
    // email.current.style.border = '1px solid red'
    // message.current.style.border = '1px solid red'    
    name.current.focus();
  }

  const changeToBlue = ()=>{
    name.current.style.border = '1px solid blue'
    email.current.style.border = '1px solid blue'
    message.current.style.border = '1px solid blue'    
  }

  return (
    <div className='form-container'>
      <form>
        <div className="form-group">
          <input type="text" ref={name} className='user-name' placeholder='Enter your name....' />
        </div> 
        <div className="form-group">
          <input type="text" ref={email} className='user-email' placeholder='Enter your email....' />
        </div> 
        <div className="form-group">
          <textarea className='user-message' ref={message} rows='10' placeholder='Enter your message.....'></textarea>
        </div> 
        <div className="form-group">
          <button className='btn-create' type='button' onClick={()=> userInputReceiver()}>Create</button>
        </div> 
        <div className="form-group">
          <button className='btn-create btn-red' type="button" onClick={ ()=> changeToRed() }>Change Red</button>
          <button className='btn-create btn-blue' type="button" onClick={ ()=> changeToBlue() }>Change Blue</button>
        </div>
      </form>      
    </div>
  )
}

export default App
