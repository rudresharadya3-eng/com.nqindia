import React, { useState } from 'react';
import { Text, Alert } from 'react-native';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Button, Input, Screen } from '../components/UI';

export default function ProfessionalOnboardingScreen({ navigation }) {
  const [specialty, setSpecialty] = useState('Doctor');
  const [bio, setBio] = useState('');
  const [fee, setFee] = useState('500');
  const [location, setLocation] = useState('Bengaluru');

  const save = async () => {
    try {
      await setDoc(doc(db, 'profiles', auth.currentUser.uid), {
        specialty, bio, fee: Number(fee), location, userId: auth.currentUser.uid,
      });
      navigation.replace('ProfessionalHome');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Professional profile</Text>
      <Input placeholder="Specialty (e.g., Doctor, Auditor)" value={specialty} onChangeText={setSpecialty} />
      <Input placeholder="Short bio" value={bio} onChangeText={setBio} />
      <Input placeholder="Consultation fee (₹)" keyboardType="numeric" value={fee} onChangeText={setFee} />
      <Input placeholder="Location/Clinic" value={location} onChangeText={setLocation} />
      <Button title="Save" onPress={save} />
    </Screen>
  );
}
