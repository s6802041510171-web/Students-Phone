import api from "@/app/utils/crud-api";
import { router } from "expo-router";
import { Alert, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Card(props: any) {
  // ฟังก์ชันลบข้อมูลจริง
  const executeDelete = async () => {
    try {
      await api.delete('phones/' + props.phone.id);
      props.refresh();
    } catch (err) {
      console.log(err);
    }
  };


  const confirmDelete = () => {
    
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(`Are you sure you want to delete ${props.phone.name}?`);
      if (confirmed) {
        executeDelete();
      }
      return;
    }

  
    Alert.alert(
      "Confirm Deletion",
      `Are you sure you want to delete "${props.phone.name}"? This action cannot be undone.`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: executeDelete,
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.infoContainer}>
        <View style={styles.nameRow}>
          <Text style={styles.nameText}>{props.phone.name}</Text>
          <View style={[
            styles.badge, 
            props.phone.sect === 'CED' ? styles.cedBadge : styles.tctBadge
          ]}>
            <Text style={[
              styles.badgeText,
              props.phone.sect === 'CED' ? styles.cedText : styles.tctText
            ]}>{props.phone.sect}</Text>
          </View>
        </View>
        <Text style={styles.telText}>{props.phone.tel}</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          onPress={() => router.push({
            pathname: "/editPhone",
            params: {
              id: props.phone.id,
              name: props.phone.name,
              sect: props.phone.sect,
              tel: props.phone.tel,
            },
          })}
          style={styles.editBtn}
        >
          <Text style={styles.editBtnText}>EDIT</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={confirmDelete}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteBtnText}>DEL</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#334155',
  },
  infoContainer: {
    flex: 1,
    paddingRight: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F1F5F9',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  cedBadge: { backgroundColor: 'rgba(99, 102, 241, 0.15)' },
  tctBadge: { backgroundColor: 'rgba(20, 184, 166, 0.15)' },
  badgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  cedText: { color: '#818CF8' },
  tctText: { color: '#2DD4BF' },
  telText: {
    fontSize: 13,
    color: '#94A3B8',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  editBtn: {
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editBtnText: {
    color: '#CBD5E1',
    fontWeight: '700',
    fontSize: 11,
  },
  deleteBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteBtnText: {
    color: '#F87171',
    fontWeight: '700',
    fontSize: 11,
  },
});