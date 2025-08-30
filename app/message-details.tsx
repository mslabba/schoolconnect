import { ThemedText } from '@/components/ThemedText';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function MessageDetailsScreen() {
  const { message } = useLocalSearchParams();
  const messageData = typeof message === 'string' ? JSON.parse(message) : message;
  const [replyText, setReplyText] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePayment = () => {
    Alert.alert('Payment Processing', 'Payment integration to be implemented');
  };

  const handleReplySubmit = () => {
    Alert.alert('Reply Sent', 'Your reply has been submitted');
    setReplyText('');
  };

  const handleAcknowledge = (isApproved) => {
    Alert.alert(
      isApproved ? 'Approved' : 'Rejected', 
      `Message has been ${isApproved ? 'approved' : 'rejected'}`
    );
  };

  const renderActionSection = () => {
    switch (messageData.type) {
      case 'reply':
        return (
          <View style={styles.actionSection}>
            <TextInput
              style={styles.replyInput}
              placeholder="Type your reply here..."
              value={replyText}
              onChangeText={setReplyText}
              multiline
              numberOfLines={4}
            />
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleReplySubmit}>
              <ThemedText style={styles.buttonText}>Send Reply</ThemedText>
            </TouchableOpacity>
          </View>
        );

      case 'acknowledge':
        return (
          <View style={styles.actionSection}>
            <View style={styles.acknowledgeButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.approveButton]}
                onPress={() => handleAcknowledge(true)}>
                <ThemedText style={styles.buttonText}>Approve</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.rejectButton]}
                onPress={() => handleAcknowledge(false)}>
                <ThemedText style={styles.buttonText}>Reject</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        );

      case 'payment':
        return (
          <View style={styles.actionSection}>
            <View style={styles.paymentForm}>
              <TextInput
                style={styles.paymentInput}
                placeholder="Card Number"
                value={cardNumber}
                onChangeText={setCardNumber}
                keyboardType="number-pad"
              />
              <View style={styles.paymentRow}>
                <TextInput
                  style={[styles.paymentInput, styles.halfInput]}
                  placeholder="MM/YY"
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                />
                <TextInput
                  style={[styles.paymentInput, styles.halfInput]}
                  placeholder="CVV"
                  value={cvv}
                  onChangeText={setCvv}
                  secureTextEntry
                />
              </View>
              <TouchableOpacity 
                style={[styles.actionButton, styles.paymentButton]}
                onPress={handlePayment}>
                <ThemedText style={styles.buttonText}>
                  Pay {messageData.currency} {messageData.amount}
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.messageCard}>
        <View style={styles.messageHeader}>
          <Ionicons 
            name="mail-outline" 
            size={24} 
            color="rgb(78, 113, 149)" 
          />
          <ThemedText style={styles.title}>{messageData.title}</ThemedText>
        </View>
        <ThemedText style={styles.date}>{messageData.date}</ThemedText>
        <ThemedText style={styles.from}>{messageData.from}</ThemedText>
        <ThemedText style={styles.content}>{messageData.content}</ThemedText>
        
        {messageData.attachments?.length > 0 && (
          <View style={styles.attachments}>
            {messageData.attachments.map((attachment, index) => (
              <TouchableOpacity key={index} style={styles.attachmentItem}>
                <Ionicons name="document-outline" size={20} color="#666" />
                <ThemedText style={styles.attachmentText}>
                  {attachment.name}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {renderActionSection()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  messageCard: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgb(78, 113, 149)',
    marginLeft: 12,
    flex: 1,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  from: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 16,
  },
  actionSection: {
    padding: 16,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    marginTop: 0,
  },
  replyInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  actionButton: {
    backgroundColor: 'rgb(78, 113, 149)',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  approveButton: {
    backgroundColor: '#34c759',
    flex: 1,
    marginRight: 8,
  },
  rejectButton: {
    backgroundColor: '#ff3b30',
    flex: 1,
    marginLeft: 8,
  },
  paymentButton: {
    backgroundColor: '#34c759',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  acknowledgeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  paymentForm: {
    gap: 12,
  },
  paymentInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  attachments: {
    marginTop: 16,
    gap: 8,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  attachmentText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
});