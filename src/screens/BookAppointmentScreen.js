import React, { useState } from 'react';
import { Text, Alert } from 'react-native';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Button, Input, Screen } from '../components/UI';

export default function BookAppointmentScreen({ route, navigation }) {
  const { pro } = route.params;
  const [when, setWhen] = useState('2025-09-05 15:00');
  const [notes, setNotes] = useState('');

  const book = async () => {
    try {
      const price = Number(pro.fee) || 500;
      const paymentLink = 'https://buy.stripe.com/test_123456'; // replace with your real Payment Link
      await addDoc(collection(db, 'appointments'), {
        professionalId: pro.userId,
        professionalName: pro.specialty,
        clientId: auth.currentUser.uid,
        time: when,
        notes,
        status: 'scheduled',
        price,
        paymentLink,
        createdAt: Date.now(),
      });
      Alert.alert('Booked', 'Appointment created. Proceed to payment.');
      navigation.navigate('Payment', { url: paymentLink });
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <Screen>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>{pro.specialty} – ₹{pro.fee}</Text>
      <Input placeholder="YYYY-MM-DD HH:mm" value={when} onChangeText={setWhen} />
      <Input placeholder="Notes (optional)" value={notes} onChangeText={setNotes} />
      <Button title="Book appointment" onPress={book} />
    </Screen>
  );
}