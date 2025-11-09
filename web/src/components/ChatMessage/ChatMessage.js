import React from "react";
import './ChatMessage.css';
import Avatar from '../../assets/avatar';

// user (user | chatgpt)
// message: aonda vai estar o prompt
export const ChatMessage = ({ message }) => {
    return (<div className={
        `chat-message 
        ${message.user === 'user'} && 'chatgpt'`}
        >
            <div className="chat-message-center">
                <div className={
                    `avatar 
                    ${message.user === 'user' && 'chatgpt'}`}
                >
                    {message.user === 'user' && (
                        <Avatar/>
                    )}
                </div>
                <div className="message">
                    {message.message}
                </div>
            </div>
        </div>
    );
}