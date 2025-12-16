'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import msgStyles from './messages.module.css';

interface Message {
    id: string;
    sender: string;
    senderRole: string;
    avatar: string;
    preview: string;
    time: string;
    unread: boolean;
    messages: { content: string; fromMe: boolean; time: string }[];
}

export default function MessagesPage() {
    const [selectedConversation, setSelectedConversation] = useState<string>('1');
    const [newMessage, setNewMessage] = useState('');

    const conversations: Message[] = [
        {
            id: '1',
            sender: 'Sarah Johnson',
            senderRole: 'HR Manager at TechCorp',
            avatar: 'SJ',
            preview: 'Welcome to TechCorp! We\'re excited to have you...',
            time: '2 hours ago',
            unread: true,
            messages: [
                { content: 'Hi John! Congratulations on accepting the offer. We\'re thrilled to have you join TechCorp!', fromMe: false, time: '10:30 AM' },
                { content: 'Thank you so much! I\'m very excited to start.', fromMe: true, time: '10:35 AM' },
                { content: 'Welcome to TechCorp! We\'re excited to have you join our team. Here\'s what to expect in the coming days:\n\n1. Background check (3-5 business days)\n2. IT setup will begin after background check\n3. You\'ll receive your equipment before Dec 15\n\nFeel free to reach out if you have any questions!', fromMe: false, time: '11:00 AM' },
            ],
        },
        {
            id: '2',
            sender: 'Mike Chen',
            senderRole: 'Engineering Manager at TechCorp',
            avatar: 'MC',
            preview: 'Looking forward to working with you!',
            time: '1 day ago',
            unread: false,
            messages: [
                { content: 'Hi John! I\'ll be your direct manager. Looking forward to working with you!', fromMe: false, time: 'Yesterday' },
                { content: 'Hi Mike! Great to meet you. I\'m really excited about the role.', fromMe: true, time: 'Yesterday' },
                { content: 'Looking forward to working with you! We have a great team and I think you\'ll fit right in.', fromMe: false, time: 'Yesterday' },
            ],
        },
        {
            id: '3',
            sender: 'IT Support',
            senderRole: 'TechCorp IT Department',
            avatar: 'IT',
            preview: 'Your laptop has been ordered...',
            time: '2 days ago',
            unread: false,
            messages: [
                { content: 'Hello! Your MacBook Pro has been ordered and will be shipped to your address before your start date.', fromMe: false, time: '2 days ago' },
            ],
        },
    ];

    const selectedMessages = conversations.find(c => c.id === selectedConversation)?.messages || [];

    const handleSend = () => {
        if (newMessage.trim()) {
            // In a real app, this would send the message
            setNewMessage('');
        }
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="candidate" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Messages</h1>
                    <p className={styles.pageDescription}>Communicate with your hiring team</p>
                </div>

                <div className={msgStyles.messagesContainer}>
                    {/* Conversations List */}
                    <div className={msgStyles.conversationsList}>
                        {conversations.map((conv) => (
                            <div
                                key={conv.id}
                                className={`${msgStyles.conversationItem} ${selectedConversation === conv.id ? msgStyles.active : ''} ${conv.unread ? msgStyles.unread : ''}`}
                                onClick={() => setSelectedConversation(conv.id)}
                            >
                                <div className={msgStyles.convAvatar}>{conv.avatar}</div>
                                <div className={msgStyles.convInfo}>
                                    <div className={msgStyles.convHeader}>
                                        <span className={msgStyles.convName}>{conv.sender}</span>
                                        <span className={msgStyles.convTime}>{conv.time}</span>
                                    </div>
                                    <div className={msgStyles.convRole}>{conv.senderRole}</div>
                                    <div className={msgStyles.convPreview}>{conv.preview}</div>
                                </div>
                                {conv.unread && <div className={msgStyles.unreadDot}></div>}
                            </div>
                        ))}
                    </div>

                    {/* Chat Area */}
                    <div className={msgStyles.chatArea}>
                        <div className={msgStyles.chatHeader}>
                            <div className={msgStyles.chatAvatar}>
                                {conversations.find(c => c.id === selectedConversation)?.avatar}
                            </div>
                            <div className={msgStyles.chatInfo}>
                                <div className={msgStyles.chatName}>
                                    {conversations.find(c => c.id === selectedConversation)?.sender}
                                </div>
                                <div className={msgStyles.chatRole}>
                                    {conversations.find(c => c.id === selectedConversation)?.senderRole}
                                </div>
                            </div>
                        </div>

                        <div className={msgStyles.chatMessages}>
                            {selectedMessages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`${msgStyles.message} ${msg.fromMe ? msgStyles.sent : msgStyles.received}`}
                                >
                                    <div className={msgStyles.messageContent}>{msg.content}</div>
                                    <div className={msgStyles.messageTime}>{msg.time}</div>
                                </div>
                            ))}
                        </div>

                        <div className={msgStyles.chatInput}>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Type your message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button className="btn btn-primary" onClick={handleSend}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="22" y1="2" x2="11" y2="13" />
                                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
