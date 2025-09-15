import React, { useEffect, useState } from 'react';
import { Text, FlatList, View } from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Screen } from '@/components/UI';

export default function AppointmentsListScreen() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async () => {
    const q1 = query(collection(db, 'appointments'), where('clientId', '==', auth.currentUser.uid));
    const q2 = query(collection(db, 'appointments'), where('professionalId', '==', auth.currentUser.uid));
    const [s1, s2] = await Promise.all([getDocs(q1), getDocs(q2)]);
    const list = [...s1.docs, ...s2.docs].map(d => ({ id: d.id, ...d.data() }));
    setItems(list.sort((a,b)=>a.time.localeCompare(b.time)));
  })(); }, []);

  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 10 }}>Appointments</Text>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor:'#fff', borderRadius:12, padding:14, marginVertical:8, borderWidth:1, borderColor:'#e6eef8' }}>
            <Text style={{ fontWeight:'700' }}>{item.time} • ₹{item.price}</Text>
            <Text>{item.professionalName}</Text>
            <Text style={{ opacity:.7 }}>{item.status}</Text>
          </View>
        )}
      />
    </Screen>
  );
}
