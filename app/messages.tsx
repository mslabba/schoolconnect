import { ThemedText } from '@/components/ThemedText';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const messages = {
  1: [
    {
      id: 1,
      date: '2025-08-29',
      title: 'Math Homework Update',
      content: 'Ava has been doing exceptionally well in mathematics this week.',
      from: 'Mrs. Smith - Math Teacher'
    },
    {
      id: 2,
      date: '2025-08-28',
      title: 'School Trip Permission',
      content: 'Please sign the permission slip for next week\'s science museum visit.',
      from: 'Mr. Johnson - Class Teacher'
    }
  ]
};

export default function MessagesScreen() {
  const { showActionSheetWithOptions } = useActionSheet();
  const { studentId, studentName } = useLocalSearchParams();
  const studentMessages = messages[Number(studentId)] || [];

  const handleMessagePress = (message) => {
    const options = ['Mark as unread', 'Approve', 'Delete', 'Cancel'];
    const destructiveButtonIndex = 2;
    const cancelButtonIndex = 3;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
        containerStyle: styles.actionSheet,
        textStyle: styles.actionSheetText,
      },
      (selectedIndex) => {
        switch (selectedIndex) {
          case 0:
            Alert.alert('Message marked as unread');
            break;
          case 1:
            Alert.alert('Message approved');
            break;
          case 2:
            Alert.alert(
              'Delete Message',
              'Are you sure you want to delete this message?',
              [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Delete', 
                  style: 'destructive',
                  onPress: () => console.log('Delete message:', message.id)
                },
              ]
            );
            break;
        }
      }
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        {studentMessages.map((message) => (
          <TouchableOpacity
            key={message.id}
            style={styles.messageCard}
            onPress={() => handleMessagePress(message)}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.messageTitle}>{message.title}</ThemedText>
            <ThemedText style={styles.messageDate}>{message.date}</ThemedText>
            <ThemedText style={styles.messageContent}>{message.content}</ThemedText>
            <ThemedText style={styles.messageFrom}>{message.from}</ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  messageCard: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  messageTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
    marginBottom: 4,
  },
  messageDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  messageContent: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  messageFrom: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  actionSheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  actionSheetText: {
    fontSize: 16,
    color: 'rgb(78, 113, 149)',
  }
});