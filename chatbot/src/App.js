import { useState, useEffect } from "react";

import './App.css';

function App() {
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState('');
  const [currenttitle, setTitle] = useState('')
  const [previousChats, setPreviousChats] = useState([]);


  const clearChat = () => {
    setMessages(null);
    setValue('')
    setTitle('')
  }

  const handleClick = (uniqueTitle) => {
    setTitle(uniqueTitle)
  }




  const getMessages = async () => {
    const response = await fetch('http://localhost:5000/chat', {
      method: "POST",
      body: JSON.stringify({
        message: value
      }),
      headers: { 'Content-Type': 'application/json' },
    })

    const data = await response.json();
    setMessages(data.choices[0].message);

  }


  // Watch for new messages 
  // Whenever we get a new reply we shoudld append both the user's message and the AI's reply to the chat history. 

  useEffect(() => {
    if (!currenttitle && value && messages) {
      setTitle(value);
    }
    if (currenttitle && value && messages) {
      setPreviousChats(prevChats => (
        [...prevChats, // Keeps old chat messages 
        {
          title: currenttitle,
          role: 'user',
          content: value
        },
        {
          title: currenttitle,
          role: 'assistant',
          content: messages.content
        }
        ]
      ))
      setValue('') // Clear input after sending


    }

  }, [messages, currenttitle]) // Runs whenever message changes



  const Chat = previousChats.filter(previousChats => previousChats.title === currenttitle)
  const uniqueTitles = Array.from(new Set(previousChats.map(previousChat => previousChat.title)))



  return (
    <div className="App">

      <div className='sidebar'>
        <button className='newchat-btn' onClick={clearChat}>+ NewChat</button>
        <ul className="history">

          {uniqueTitles.map((uniqueTitle, index) =>
            <li key={index} style={{ cursor: 'pointer' }} onClick={() => handleClick(uniqueTitle)}>
              {uniqueTitle}
            </li>


          )}
        </ul>
        <p>Made by Charles</p>
      </div>

      <div className='main'>

        <h2>Chat Bot</h2>


        <ul className='feed'>
          {Chat.map((chatMsg, index) =>
            <li key={index}>
              <p className="role">{chatMsg.role}</p>
              <p>{chatMsg.content} </p>
            </li>
          )}
        </ul>



        <div className='bottom=container'>
          <div className='input-container'>
            <input value={value} onChange={(e) => setValue(e.target.value)}></input>
            <p className="submit-btn" onClick={getMessages} > ➡ </p>
          </div>

          <p className="info">
            Chat Bot<br />
            Our goal is to make AI systems more safe to interact with.
          </p>
        </div>



      </div>

    </div>
  );
}

export default App;


// const createNewChat = () => {
//   setMessage(null)
//   setValue(" ")
//   setCurrentTitle(null)
// }


// const handleClick = (uniqueTitle) => {
//   setCurrentTitle(uniqueTitle)
//   setMessage(null)
//   setValue(" ")

// }
