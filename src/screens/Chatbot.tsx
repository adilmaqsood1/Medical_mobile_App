import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  TextInput,
  Button,
  Avatar,
  ActivityIndicator
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { sendMessage, addUserMessage, clearMessages } from '../store/slices/chatbotSlice';
import { ChatMessage, ChatbotState } from '../types';
import DisclaimerBanner from '../components/DisclaimerBanner';

const Chatbot: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { messages, loading, error } = useSelector((state: RootState) => state.chatbot as ChatbotState);
  const [inputMessage, setInputMessage] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const message = inputMessage.trim();
    setInputMessage('');
    
    // Add user message immediately
    dispatch(addUserMessage(message));
    
    // Send to AI
    dispatch(sendMessage(message));
  };

  const handleClearChat = () => {
    dispatch(clearMessages());
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (message: ChatMessage, index: number) => {
    const isUser = message.isUser;
    
    return (
      <View key={message.id} style={[
        styles.messageContainer,
        isUser ? styles.userMessageContainer : styles.botMessageContainer
      ]}>
        <View style={[
          styles.messageBubble,
          isUser ? styles.userMessage : styles.botMessage
        ]}>
          {!isUser && (
            <View style={styles.botHeader}>
              <Avatar.Icon 
                size={24} 
                icon="robot" 
                style={styles.botAvatar}
              />
              <Paragraph style={styles.botName}>MediAssist AI</Paragraph>
            </View>
          )}
          
          <Paragraph style={[
            styles.messageText,
            isUser ? styles.userMessageText : styles.botMessageText
          ]}>
            {message.text}
          </Paragraph>
          
          <Paragraph style={[
            styles.messageTime,
            isUser ? styles.userMessageTime : styles.botMessageTime
          ]}>
            {formatTime(new Date(message.timestamp))}
          </Paragraph>
        </View>
      </View>
    );
  };

  const suggestedQuestions = [
    "What should I do if I have a fever?",
    "How can I manage stress and anxiety?",
    "What are the symptoms of dehydration?",
    "When should I see a doctor for a headache?",
    "How can I improve my sleep quality?",
  ];

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <DisclaimerBanner />
      
      <View style={styles.chatContainer}>
        <View style={styles.header}>
          <Title style={styles.headerTitle}>AI Health Assistant</Title>
          {messages.length > 0 && (
            <Button mode="text" onPress={handleClearChat} textColor="#F44336">
              Clear Chat
            </Button>
          )}
        </View>

        <ScrollView 
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.length === 0 ? (
            <View style={styles.welcomeContainer}>
              <Avatar.Icon 
                size={64} 
                icon="robot" 
                style={styles.welcomeAvatar}
              />
              <Title style={styles.welcomeTitle}>Hello! I'm your AI Health Assistant</Title>
              <Paragraph style={styles.welcomeText}>
                I can help answer general health questions and provide information about 
                symptoms, wellness tips, and when to seek medical care.
              </Paragraph>
              
              <View style={styles.suggestionsContainer}>
                <Paragraph style={styles.suggestionsTitle}>Try asking me:</Paragraph>
                {suggestedQuestions.map((question: string, index: number) => (
                  <Button
                    key={index}
                    mode="outlined"
                    onPress={() => setInputMessage(question)}
                    style={styles.suggestionButton}
                    contentStyle={styles.suggestionButtonContent}
                  >
                    {question}
                  </Button>
                ))}
              </View>
            </View>
          ) : (
            messages.map((message: ChatMessage, index: number) => renderMessage(message, index))
          )}
          
          {loading && (
            <View style={styles.loadingContainer}>
              <View style={styles.botTyping}>
                <Avatar.Icon 
                  size={24} 
                  icon="robot" 
                  style={styles.botAvatar}
                />
                <View style={styles.typingIndicator}>
                  <ActivityIndicator size="small" color="#666" />
                  <Paragraph style={styles.typingText}>AI is typing...</Paragraph>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            label="Ask me a health question..."
            value={inputMessage}
            onChangeText={setInputMessage}
            onSubmitEditing={handleSendMessage}
            style={styles.textInput}
            multiline
            maxLength={500}
            disabled={loading}
            right={
              <TextInput.Icon 
                icon="send" 
                onPress={handleSendMessage}
                disabled={!inputMessage.trim() || loading}
              />
            }
          />
        </View>

        <View style={styles.disclaimerFooter}>
          <Icon name="info" size={16} color="#666" />
          <Paragraph style={styles.disclaimerFooterText}>
            This AI provides general information only. Always consult healthcare professionals for medical advice.
          </Paragraph>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  chatContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 32,
  },
  welcomeContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  welcomeAvatar: {
    backgroundColor: '#6200ee',
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  suggestionsContainer: {
    width: '100%',
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  suggestionButton: {
    marginBottom: 8,
    borderColor: '#6200ee',
  },
  suggestionButtonContent: {
    paddingVertical: 8,
  },
  messageContainer: {
    marginBottom: 16,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  userMessage: {
    backgroundColor: '#6200ee',
    borderBottomRightRadius: 4,
  },
  botMessage: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    elevation: 1,
  },
  botHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  botAvatar: {
    backgroundColor: '#6200ee',
    marginRight: 8,
  },
  botName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: '#fff',
  },
  botMessageText: {
    color: '#333',
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
  },
  userMessageTime: {
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  botMessageTime: {
    color: '#999',
  },
  loadingContainer: {
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  botTyping: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    elevation: 1,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  typingText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  inputContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  textInput: {
    backgroundColor: '#f8f9fa',
  },
  disclaimerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff3cd',
  },
  disclaimerFooterText: {
    flex: 1,
    fontSize: 11,
    color: '#856404',
    marginLeft: 8,
  },
});

export default Chatbot;