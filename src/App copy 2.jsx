import React , {useState , useEffect} from 'react'
import './App.css'

const App = () => {
  const [message,setMessage] = useState('This is testing message')
  const [description , setDes] = useState('This is description')
  const [posts ,setPost] = useState([])

  const fetchData = async() =>{
    const data = await fetch('https://jsonplaceholder.typicode.com/posts')
                  .then(response => response.json())
                  .catch(error => console.log(error.message) )
    setPost(data)
    // console.log(posts);
    
    
  }
  useEffect(() => {
    console.log('useEffect hook testing......');
    
    fetchData() //error side effect
  // eslint-disable-next-line react-hooks/exhaustive-deps
  } , [message,description])  // check newMessage != oldMessage
  

  return (
    <div>
      <p>{message}</p>
      <button onClick={() => setMessage('update text')}>Set message</button>
      <hr />

      <p>{description}</p>
      <button onClick={ () => setDes('update description..')}>set description</button>
      <hr />

      <h1>API data post</h1>
      <hr />
      {
        posts.map((post)=>(
          <div key={post.id}>
            {post.title}
          </div>
        ))
      }
    </div>
  )
}

export default App
