import { ThemedText } from '@/components/ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const messages = {
  1: [
    {
      id: 1,
      type: 'normal',
      date: '2025-08-29',
      title: 'Math Homework Update',
      content: 'Ava has been doing exceptionally well in mathematics this week.',
      from: 'Mrs. Smith - Math Teacher',
      status: 'unread',
      attachments: []
    },
    {
      id: 2,
      type: 'acknowledge',
      date: '2025-08-28',
      title: 'School Trip Permission',
      content: 'Please sign the permission slip for next week\'s science museum visit.',
      from: 'Mr. Johnson - Class Teacher',
      status: 'action_needed',
      attachments: [
        { type: 'pdf', name: 'permission_slip.pdf', url: 'https://example.com/slip.pdf' }
      ]
    },
    {
      id: 3,
      type: 'reply',
      date: '2025-08-27',
      title: 'Parent-Teacher Meeting Scheduling',
      content: 'Please suggest your preferred time slot for the meeting.',
      from: 'Mrs. Wilson - Class Teacher',
      status: 'action_needed',
      attachments: []
    },
    {
      id: 4,
      type: 'payment',
      date: '2025-08-26',
      title: 'Annual Sports Day Fee',
      content: 'Please pay the sports day participation fee of $25.',
      from: 'School Admin',
      status: 'payment_due',
      amount: 25.00,
      currency: 'USD',
      attachments: []
    }
  ]
};

export default function StudentDetailsScreen() {
  const router = useRouter();
  const { student } = useLocalSearchParams();
  const studentData = typeof student === 'string' ? JSON.parse(student) : student;
  const studentMessages = messages[studentData.id] || [];

  const handleMessagePress = (message) => {
    router.push({
      pathname: '/message-details',
      params: { message: JSON.stringify(message) }
    });
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'normal': return 'information-circle-outline';
      case 'acknowledge': return 'checkmark-circle-outline';
      case 'reply': return 'chatbubble-outline';
      case 'payment': return 'card-outline';
      default: return 'mail-outline';
    }
  };

  const renderMessageAction = (message) => {
    const handleActionPress = () => {
      router.push({
        pathname: '/message-details',
        params: { message: JSON.stringify(message) }
      });
    };

    switch (message.type) {
      case 'acknowledge':
        return (
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handleActionPress}>
            <ThemedText style={styles.actionButtonText}>Acknowledge</ThemedText>
          </TouchableOpacity>
        );
      case 'reply':
        return (
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handleActionPress}>
            <ThemedText style={styles.actionButtonText}>Reply</ThemedText>
          </TouchableOpacity>
        );
      case 'payment':
        return (
          <TouchableOpacity 
            style={[styles.actionButton, styles.paymentButton]}
            onPress={handleActionPress}>
            <ThemedText style={styles.actionButtonText}>
              Pay {message.currency} {message.amount}
            </ThemedText>
          </TouchableOpacity>
        );
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <Image source={studentData.icon} style={styles.avatar} />
        <ThemedText style={styles.name}>{studentData.name}</ThemedText>
        <ThemedText style={styles.classText}>{studentData.class}</ThemedText>
      </View>

      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['All', 'Unread', 'Action Needed', 'Payments Due'].map((filter) => (
            <TouchableOpacity key={filter} style={styles.filterChip}>
              <ThemedText style={styles.filterText}>{filter}</ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.messagesSection}>
        <ThemedText style={styles.sectionTitle}>Messages</ThemedText>
        {studentMessages.map((message) => (
          <TouchableOpacity
            key={message.id}
            style={styles.messageCard}
            onPress={() => handleMessagePress(message)}
          >
            <View style={styles.messageHeader}>
              <Ionicons 
                name={getMessageIcon(message.type)} 
                size={24} 
                color="rgb(78, 113, 149)" 
              />
              <ThemedText style={styles.messageTitle}>{message.title}</ThemedText>
              {message.status === 'unread' && (
                <View style={styles.unreadDot} />
              )}
            </View>
            <ThemedText numberOfLines={2} style={styles.messagePreview}>
              {message.content}
            </ThemedText>
            <View style={styles.messageFooter}>
              <ThemedText style={styles.messageFrom}>{message.from}</ThemedText>
              <ThemedText style={styles.messageDate}>{message.date}</ThemedText>
            </View>
            {message.attachments.length > 0 && (
              <View style={styles.attachments}>
                <Ionicons name="attach" size={16} color="#666" />
                <ThemedText style={styles.attachmentText}>
                  {message.attachments.length} attachment(s)
                </ThemedText>
              </View>
            )}
            {renderMessageAction(message)}
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  profileSection: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
    marginBottom: 4,
  },
  classText: {
    fontSize: 16,
    color: '#666',
  },
  filterSection: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f0f4f8',
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    color: 'rgb(78, 113, 149)',
    fontSize: 14,
  },
  messagesSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
    marginBottom: 16,
  },
  messageCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
    flex: 1,
  },
  messageDate: {
    fontSize: 14,
    color: '#666',
  },
  messagePreview: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  messageFrom: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  noMessages: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    fontStyle: 'italic',
  },
  actionButton: {
    backgroundColor: 'rgb(78, 113, 149)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  paymentButton: {
    backgroundColor: '#34c759',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff3b30',
    marginLeft: 8,
  },
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  attachments: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  attachmentText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#666',
  },
});