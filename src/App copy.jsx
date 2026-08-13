import React  from 'react'
import ChildOne from './components/ChildOne'
import ChildTwo from './components/ChildTwo'
import ChildThree from './components/ChildThree'
import ThemeContext from './context/ThemeContext'

const App = () => {
  const theme = 'white'
  return (
    <div>
      <h1>Context </h1>
      <hr />
      <ThemeContext.Provider value={theme}>
        <ChildOne title='this is testing message from ROOT component'/>
        <ChildTwo title='this is testing message from ROOT component'/>
        <ChildThree title='this is testing message from ROOT component'/>
      </ThemeContext.Provider>
      
    </div>
  )
}

export default App
