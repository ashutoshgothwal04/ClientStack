const Message = require('../models/Message');
const Conversation = require('../models/Conversation');
const User = require('../models/User');

const socketHandlers = (io) => {
  const userSockets = {};

  io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // User connects
    socket.on('userOnline', (userId) => {
      userSockets[userId] = socket.id;
      io.emit('userStatus', { userId, status: 'online' });
    });

    // User disconnects
    socket.on('disconnect', () => {
      for (let userId in userSockets) {
        if (userSockets[userId] === socket.id) {
          delete userSockets[userId];
          io.emit('userStatus', { userId, status: 'offline' });
          break;
        }
      }
      console.log('User disconnected:', socket.id);
    });

    // Send message
    socket.on('sendMessage', async (data) => {
      const { sender, recipient, conversationId, content } = data;

      try {
        const message = await Message.create({
          sender,
          recipient,
          conversation: conversationId,
          content,
        });

        await Conversation.findByIdAndUpdate(conversationId, {
          lastMessage: message._id,
          lastMessageTime: new Date(),
        });

        const populatedMessage = await message.populate('sender', 'name email profileImage');

        // Emit to sender
        socket.emit('messageReceived', populatedMessage);

        // Emit to recipient if online
        const recipientSocketId = userSockets[recipient];
        if (recipientSocketId) {
          io.to(recipientSocketId).emit('newMessage', populatedMessage);
        }
      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Join conversation room
    socket.on('joinConversation', (conversationId) => {
      socket.join(`conversation-${conversationId}`);
    });

    // Leave conversation room
    socket.on('leaveConversation', (conversationId) => {
      socket.leave(`conversation-${conversationId}`);
    });

    // Typing indicator
    socket.on('userTyping', (data) => {
      const { conversationId, userId } = data;
      io.to(`conversation-${conversationId}`).emit('userTyping', { userId });
    });

    socket.on('userStoppedTyping', (data) => {
      const { conversationId, userId } = data;
      io.to(`conversation-${conversationId}`).emit('userStoppedTyping', { userId });
    });
  });
};

module.exports = socketHandlers;
