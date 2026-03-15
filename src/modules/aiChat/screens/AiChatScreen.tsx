import React, {useState} from 'react';
import {FlatList, Text, TextInput, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import PrimaryButton from '@components/buttons/PrimaryButton';
import {useSendAiMessageMutation} from '@api/aiChatApi';
import {ENV} from '@config/env';

interface LocalMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const AiChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [input, setInput] = useState('');
  const [sendMessage, {isLoading}] = useSendAiMessageMutation();

  const handleSend = async () => {
    if (!input.trim()) {
      return;
    }

    const userMessage: LocalMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      const response = await sendMessage({
        employeeId: 'E123',
        workspaceId: ENV.WORKSPACE_ID,
        messages: [
          ...messages.map(m => ({role: m.role, content: m.content})),
          {role: 'user', content: userMessage.content},
        ],
      }).unwrap();

      setMessages(prev => [
        ...prev,
        {
          id: response.id,
          role: response.message.role,
          content: response.message.content,
        },
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          role: 'assistant',
          content: 'Sorry, I was unable to answer that.',
        },
      ]);
    }
  };

  return (
    <ScreenContainer>
      <Heading level={1}>AI HR Assistant</Heading>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        style={styles.list}
        renderItem={({item}) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.assistantBubble,
            ]}
          >
            <Text style={styles.bubbleText}>{item.content}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask HR-related questions..."
          value={input}
          onChangeText={setInput}
        />
        <PrimaryButton
          title={isLoading ? '...' : 'Send'}
          onPress={handleSend}
          disabled={isLoading}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
    marginVertical: 8,
  },
  bubble: {
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
    maxWidth: '80%',
  },
  userBubble: {
    backgroundColor: '#2563EB',
    alignSelf: 'flex-end',
  },
  assistantBubble: {
    backgroundColor: '#E5E7EB',
    alignSelf: 'flex-start',
  },
  bubbleText: {
    color: '#111827',
  },
  inputRow: {
    flexDirection: 'column',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
});

export default AiChatScreen;

