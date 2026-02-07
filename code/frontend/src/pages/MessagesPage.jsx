import React, { useState, useEffect } from 'react';
import { messageAPI } from '../services/api';
import { useSocket } from '../context/SocketContext';
import { Send, Loader } from 'lucide-react';

export default function MessagesPage() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const { socket } = useSocket();

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages();
    }
  }, [selectedConversation]);

  useEffect(() => {
    if (socket && selectedConversation) {
      socket.emit('joinConversation', selectedConversation._id);

      socket.on('newMessage', (message) => {
        setMessages((prev) => [...prev, message]);
      });

      return () => {
        socket.emit('leaveConversation', selectedConversation._id);
        socket.off('newMessage');
      };
    }
  }, [socket, selectedConversation]);

  const fetchConversations = async () => {
    try {
      const response = await messageAPI.getConversations();
      setConversations(response.data.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    setMessagesLoading(true);
    try {
      const response = await messageAPI.getMessages(selectedConversation._id);
      setMessages(response.data.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setMessagesLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim()) {
      return;
    }

    try {
      const message = await messageAPI.sendMessage({
        recipientId: selectedConversation.participants[0]._id,
        conversationId: selectedConversation._id,
        content: newMessage,
      });

      setMessages((prev) => [...prev, message.data.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Messages</h1>

      <div className="grid lg:grid-cols-3 gap-6 h-96 md:h-screen">
        {/* Conversations List */}
        <div className="card lg:col-span-1 overflow-y-auto">
          <h2 className="font-bold text-lg mb-4">Conversations</h2>
          {loading ? (
            <div className="flex items-center justify-center">
              <Loader className="w-6 h-6 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
            </div>
          ) : conversations.length === 0 ? (
            <p style={{ color: 'hsl(var(--color-neutral-600))' }}>No conversations yet</p>
          ) : (
            <div className="space-y-2">
              {conversations.map((conversation) => (
                <div
                  key={conversation._id}
                  onClick={() => setSelectedConversation(conversation)}
                  className="p-3 rounded cursor-pointer"
                  style={{
                    backgroundColor:
                      selectedConversation?._id === conversation._id
                        ? 'hsl(var(--color-primary))'
                        : 'hsl(var(--color-neutral-100))',
                    color:
                      selectedConversation?._id === conversation._id
                        ? 'white'
                        : 'hsl(var(--color-neutral-700))',
                  }}
                >
                  <p className="font-semibold">{conversation.participants[0].name}</p>
                  <p className="text-sm truncate">{conversation.lastMessage?.content || 'No messages yet'}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Messages Area */}
        <div className="card lg:col-span-2 flex flex-col">
          {selectedConversation ? (
            <>
              <div className="border-b border-gray-300 pb-4 mb-4">
                <h2 className="font-bold text-xl">{selectedConversation.participants[0].name}</h2>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {messagesLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader className="w-6 h-6 animate-spin" style={{ color: 'hsl(var(--color-primary))' }} />
                  </div>
                ) : messages.length === 0 ? (
                  <p style={{ color: 'hsl(var(--color-neutral-600))' }}>No messages yet. Start the conversation!</p>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message._id}
                      className={`flex ${message.sender._id === localStorage.getItem('userId') ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className="px-4 py-2 rounded-lg max-w-xs"
                        style={{
                          backgroundColor:
                            message.sender._id === localStorage.getItem('userId')
                              ? 'hsl(var(--color-primary))'
                              : 'hsl(var(--color-neutral-200))',
                          color:
                            message.sender._id === localStorage.getItem('userId')
                              ? 'white'
                              : 'hsl(var(--color-neutral-700))',
                        }}
                      >
                        <p>{message.content}</p>
                        <p className="text-xs mt-1 opacity-70">
                          {new Date(message.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 border border-gray-300 rounded px-4 py-2"
                />
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p style={{ color: 'hsl(var(--color-neutral-600))' }}>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
