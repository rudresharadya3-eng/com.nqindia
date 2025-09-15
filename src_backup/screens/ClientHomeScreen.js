import React, { useEffect, useState } from 'react';
import { Text, FlatList, TouchableOpacity, View } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Screen } from '../components/UI';

export default function ClientHomeScreen({ navigation }) {
  const [pros, setPros] = useState([]);
  useEffect(() => { (async () => {
    const snap = await getDocs(collection(db, 'profiles'));
    setPros(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  })(); }, []);

  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 10 }}>Professionals</Text>
      <FlatList
        data={pros}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('BookAppointment', { pro: item })}>
            <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 14, marginVertical: 8, borderWidth:1, borderColor:'#e6eef8' }}>
              <Text style={{ fontSize: 18, fontWeight: '700' }}>{item.specialty} • ₹{item.fee}</Text>
              <Text style={{ opacity: .7 }}>{item.bio}</Text>
              <Text style={{ opacity: .7 }}>{item.location}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </Screen>
  );
}