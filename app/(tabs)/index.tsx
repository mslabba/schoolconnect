import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router'; // Add this import
import { useState } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';

const students = [
  {
    id: 1,
    name: 'Ava Johnson',
    class: 'Grade 3 - A',
    icon: require('@/assets/images/student1.jpeg'),
    unreadMessages: 2,
  },
  {
    id: 2,
    name: 'Ethan Johnson',
    class: 'Grade 1 - B',
    icon: require('@/assets/images/student2.jpeg'),
    unreadMessages: 0,
  },
];

export default function HomeScreen() {
  const router = useRouter(); // Add this line
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  const handleMenuItemPress = (item: string) => {
    console.log(`Selected menu item: ${item}`);
    toggleMenu();
    // Add your navigation logic here
    // For example:
    // if (item === 'Students') {
    //   navigation.navigate('Students');
    // }
  };

  const handleStudentPress = (student) => {
    router.push({
      pathname: '/student-details',
      params: { student: JSON.stringify(student) }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleMenu}>
          <Ionicons name="menu" size={28} color="#333" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>SchoolConnect</ThemedText>
      </View>

      <Modal
        visible={menuVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={toggleMenu}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackground}
            activeOpacity={1}
            onPress={toggleMenu}>
            <View style={styles.menuContainer}>
              {['Students', 'Academics', 'Messages'].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.menuItem}
                  onPress={() => handleMenuItemPress(item)}>
                  <ThemedText style={styles.menuText}>{item}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </View>
      </Modal>

      <View style={styles.content}>
        <ThemedText style={styles.sectionTitle}>Your Children</ThemedText>
        {students.map((student) => (
          <TouchableOpacity
            key={student.id}
            style={styles.studentCard}
            onPress={() => handleStudentPress(student)}
          >
            <Image source={student.icon} style={styles.studentImage} />
            <View style={styles.studentInfo}>
              <View style={styles.nameContainer}>
                <ThemedText style={styles.studentName}>{student.name}</ThemedText>
                {student.unreadMessages > 0 && (
                  <View style={styles.badge}>
                    <ThemedText style={styles.badgeText}>
                      {student.unreadMessages}
                    </ThemedText>
                  </View>
                )}
              </View>
              <ThemedText style={styles.studentClass}>{student.class}</ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 16,
    color: 'rgb(78 113 149)',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
    color: 'rgb(78 113 149)',
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  studentImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  studentInfo: {
    flex: 1,
    marginLeft: 16,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgb(78 113 149)',
  },
  studentClass: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#ff3b30',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    paddingHorizontal: 6,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  menuContainer: {
    width: '70%',
    height: '100%',
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 48,
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    color: 'rgb(78 113 149)',
  },
  menuText: {
    fontSize: 18,
    color: 'rgb(78 113 149)',
  },
});