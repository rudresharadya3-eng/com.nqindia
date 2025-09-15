import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Button, Screen } from '../components/UI';
import { ROLES } from '../types';

export default function RoleSelectScreen() {
  const nav = useNavigation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, 'users', auth.currentUser.uid));
      const data = snap.data();
      if (data?.role === ROLES.CLIENT) nav.replace('ClientHome');
      else if (data?.role === ROLES.PRO) nav.replace('ProfessionalHome');
      else setLoading(false);
    })();
  }, []);

  const choose = async (role) => {
    await updateDoc(doc(db, 'users', auth.currentUser.uid), { role });
    if (role === ROLES.CLIENT) nav.replace('ClientHome');
    else nav.replace('ProOnboarding');
  };

  if (loading) return null;

  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>Continue as</Text>
      <Button title="Client" onPress={() => choose(ROLES.CLIENT)} />
      <Button title="Professional (Doctor/Auditor)" onPress={() => choose(ROLES.PRO)} />
    </Screen>
  );
}