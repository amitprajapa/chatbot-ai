import React, { useState, useEffect, useRef } from 'react';
import './ChatBot.css';
import { HiArrowUp } from "react-icons/hi";
import { HashLoader } from "react-spinners";
import { marked } from 'marked';

const API_KEY = process.env.REACT_APP_GEMINI_API;
const ChatBot = () => {
    const [message, setMessage] = useState('');
    const [isSent, setIsSent] = useState(true);
    const [allMessages, setAllMessages] = useState([]);
    const [typingMessage, setTypingMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const textareaRef = useRef(null);
    const [randomItems, setRandomItems] = useState([]);

    const trainingPrompt = [
        { "role": "user", "parts": [{ "text": "Hello there! I'm the ChatAI.AI created by Amit Kumar. I'm here to help!" }] },
        { "role": "model", "parts": [{ "text": "Got it!" }] },
        { "role": "user", "parts": [{ "text": "You" }] },
        { "role": "model", "parts": [{ "text": "I am a chatbot created by Amit Kumar." }] },
    ];

const sendMessage = async () => {
        if (!API_KEY) {
            console.error('API key is missing');
            return;
        }
        setMessage('');
        const messagesToSend = [
            ...trainingPrompt,
            ...allMessages,
            { "role": "user", "parts": [{ "text": message }] }
        ];
        
        setAllMessages(prevMessages => [...prevMessages, { "role": "user", "parts": [{ "text": message }] }]);
        setIsSent(false);
        
        try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ "contents": messagesToSend })
            });

            if (!res.ok) throw new Error('Network response was not ok');
            const resJson = await res.json();
            const responseMessage = resJson.candidates[0].content.parts[0].text;

            adjustTextareaHeight();
            setMessage('');
            setIsTyping(true);
            simulateTyping(marked(responseMessage));
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setIsSent(true);
        }
    };

    const simulateTyping = (responseMessage) => {
        let index = -1;
        setTypingMessage('');
        const typingInterval = setInterval(() => {
            if (index < responseMessage.length) {
                setTypingMessage(prev => prev + responseMessage[index]);
                index++;
            } else {
                clearInterval(typingInterval);
                setIsTyping(false);
                setAllMessages(prevMessages => [...prevMessages, { "role": "model", "parts": [{ "text": responseMessage }] }]);
            }
        }, 10);
    };


    const adjustTextareaHeight = () => {
        const textarea = textareaRef.current;
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
    };

    const handleInputChange = (e) => {
        setMessage(e.target.value);
        adjustTextareaHeight();
    };

    const handleKeyDown = (e) => {
        if (message.trim() && e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    useEffect(() => {
        const recommendedPrompts = [
            { id: 1, prompt: "How can I reduce stress in daily life?" },
            { id: 2, prompt: "How do I learn a new language faster?" },
            { id: 3, prompt: "How can I stay motivated every day?" },
            { id: 4, prompt: "How do I start meditation as a beginner?" },
            { id: 5, prompt: "How can I manage my time better?" },
            { id: 6, prompt: "How can I improve my writing skills?" },
            { id: 7, prompt: "How do I become more confident while speaking?" },
            { id: 8, prompt: "How can I build healthy daily habits?" },
            { id: 9, prompt: "How can I focus better at work?" },
            { id: 10, prompt: "How can I be more productive?" },

            { id: 11, prompt: "How do I start a podcast?" },
            { id: 12, prompt: "How can I create a good morning routine?" },
            { id: 13, prompt: "How can I improve my coding skills?" },
            { id: 14, prompt: "How do I grow my professional network?" },
            { id: 15, prompt: "How can I maintain work-life balance?" },
            { id: 16, prompt: "How do I build a personal brand online?" },
            { id: 17, prompt: "How can I think more creatively?" },
            { id: 18, prompt: "How can I become a better listener?" },
            { id: 19, prompt: "How do I stop procrastinating?" },
            { id: 20, prompt: "How should I plan my finances?" },

            { id: 21, prompt: "How do I start learning digital marketing?" },
            { id: 22, prompt: "How should I prepare for an interview?" },
            { id: 23, prompt: "How can I build self-confidence?" },
            { id: 24, prompt: "How can I improve my sleep?" },
            { id: 25, prompt: "How do I start a side hustle?" },
            { id: 26, prompt: "How can I manage anxiety?" },
            { id: 27, prompt: "How do I learn graphic design?" },
            { id: 28, prompt: "How can I develop a growth mindset?" },
            { id: 29, prompt: "How can I improve my communication skills?" },
            { id: 30, prompt: "How can I stay organized at home?" },

            { id: 31, prompt: "How can I improve my memory?" },
            { id: 32, prompt: "How can I lose weight in a healthy way?" },
            { id: 33, prompt: "How do I learn photography basics?" },
            { id: 34, prompt: "How should I handle difficult conversations?" },
            { id: 35, prompt: "How can I plan a balanced diet?" },
            { id: 36, prompt: "How can a team work better together?" },
            { id: 37, prompt: "How can I practice gratitude daily?" },
            { id: 38, prompt: "How can I build strong relationships?" },
            { id: 39, prompt: "How do I start learning a musical instrument?" },
            { id: 40, prompt: "How can I stay updated with news?" },

            { id: 41, prompt: "How can I improve my writing?" },
            { id: 42, prompt: "How can I take care of my mental health?" },
            { id: 43, prompt: "How do I start exercising regularly?" },
            { id: 44, prompt: "How can I set and achieve goals?" },
            { id: 45, prompt: "How can I live a more sustainable life?" },
            { id: 46, prompt: "How can I become a better leader?" },
            { id: 47, prompt: "How can I improve my emotional intelligence?" },
            { id: 48, prompt: "How do I start learning web development?" },
            { id: 49, prompt: "How can I simplify my lifestyle?" },
            { id: 50, prompt: "How can I reduce screen time?" }
        ];
        const shuffledPrompts = recommendedPrompts.sort(() => 0.5 - Math.random());
        setRandomItems(shuffledPrompts.slice(0, 3));
    }, []);

    const setRecommended = (prompt) => {
        setMessage(prompt);
    }

    return (
        <div className="chatbot-container">
            <div className="chat-header">
                <span>ChatAI.AI</span>
            </div>

            <div className="chat-body" >
                <div className='message_body'>
                    {allMessages.length > 0 ? (
                        allMessages.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.role}`}>
                                <div className={`message-content ${msg.role}`}>
                                    {msg.role === 'model' && (
                                        <div className='model-profile'>
                                            <img src='/icon.png' className='model-img' alt='icon' />
                                            <span>Chat AI</span>
                                        </div>
                                    )}
                                    <div className={`response-message ${msg.role}`} dangerouslySetInnerHTML={{ __html: msg.parts[0].text }}></div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="suggestions">
                            <h1>How can I help you today?</h1>
                            <div className="suggestions_container">
                                {randomItems.map((prompt, index) => (
                                    <div
                                        key={index}
                                        className="suggestion-card"
                                        onClick={() => setRecommended(prompt.prompt)}
                                    >
                                        <p>{prompt.prompt}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {isTyping && (
                        <div className="chat-message model">
                            <div className="message-content model">
                                <div className='model-profile'>
                                    <img src='/icon.png' className='model-img' alt='icon' />
                                    <span>Chat AI</span>
                                </div>
                                <div className='response-message' dangerouslySetInnerHTML={{ __html: typingMessage }}></div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="input-container">
                    <div className='ctr'>
                        <textarea
                            ref={textareaRef}
                            placeholder="Message ChatBot"
                            value={message}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            style={{
                                width: '100%',
                                minHeight: '10px',
                                maxHeight: '300px',
                                resize: 'none',
                                overflow: 'hidden',
                                boxSizing: 'border-box',
                            }}
                        />
                        {isSent ? (
                            <button
                                className="send-button"
                                onClick={sendMessage}
                                disabled={!message.trim()}
                                style={{
                                    backgroundColor: message.trim() && !isTyping ? 'white' : 'grey',
                                }}
                            >
                                <HiArrowUp style={{ color: message.trim() && !isTyping ? 'black' : '#2F2F2F' }} />
                            </button>
                        ) : (
                            <HashLoader color="#36d7b7" size={30} />
                        )}
                    </div>
                    <span style={{ color: 'white', fontSize: '11px' }}>Chatbot can make mistakes. Check important info.</span>
                </div>
            </div>
        </div>
    );
};

export default ChatBot;
