import React from 'react';
import { Text } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { Button, Screen } from '../components/UI';

export default function ProfessionalHomeScreen({ navigation }) {
  return (
    <Screen>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Professional Dashboard</Text>
      <Button title="View Appointments" onPress={() => navigation.navigate('Appointments')} />
      <Button title="Reception" onPress={() => navigation.navigate('Reception')} />
      <Button title="Sign out" onPress={() => signOut(auth)} style={{ backgroundColor: '#14375F' }} />
    </Screen>
  );
}