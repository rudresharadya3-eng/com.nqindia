import React, { useEffect, useState } from 'react';
import { Text, FlatList, View, TouchableOpacity } from 'react-native';
import { collection, getDocs, query, where, updateDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Screen } from '../components/UI';

export default function ReceptionDashboardScreen() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const q = query(collection(db, 'appointments'), where('professionalId', '==', auth.currentUser.uid));
    const s = await getDocs(q);
    setItems(s.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const checkIn = async (id) => {
    await updateDoc(doc(db, 'appointments', id), { status: 'checked-in' });
    await load();
  };

  useEffect(() => { load(); }, []);

  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 10 }}>Reception – Today</Text>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ backgroundColor:'#fff', borderRadius:12, padding:14, marginVertical:8, borderWidth:1, borderColor:'#e6eef8' }}>
            <Text style={{ fontWeight:'700' }}>{item.time} • Token #{(item.id.slice(-3)).toUpperCase()}</Text>
            <Text>Status: {item.status}</Text>
            {item.status !== 'checked-in' && (
              <TouchableOpacity onPress={() => checkIn(item.id)} style={{ marginTop:8, backgroundColor:'#0E6DCC', padding:10, borderRadius:10 }}>
                <Text style={{ color:'#fff', textAlign:'center' }}>Mark Check-in</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </Screen>
  );
}