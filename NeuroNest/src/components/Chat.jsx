import React, { useState } from 'react';
import './Chat.css';


const Chat = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! How are you feeling today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const newUserMessage = { text: input, sender: 'user' };
    setMessages([...messages, newUserMessage]);
    setInput('');

    // A simple, static bot response for demonstration
    setTimeout(() => {
      setMessages(prevMessages => [...prevMessages, { text: "I hear you. Remember to take a deep breath.", sender: 'bot' }]);
    }, 500);
  };

  return (
    <div className="chat-page">
      <h2>Chat with your companion</h2>
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="message-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Chat;