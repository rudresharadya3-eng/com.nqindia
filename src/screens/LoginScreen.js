import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { Button, Input, Screen } from '../components/UI';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      Alert.alert('Login failed', e.message);
    }
  };

  return (
    <Screen>
      <Text style={{ fontSize: 28, fontWeight: '800', marginBottom: 16 }}>NoQ India</Text>
      <Input placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Log in" onPress={login} />
      <Button title="Create account" onPress={() => navigation.navigate('Register')} style={{ backgroundColor: '#14375F' }} />
    </Screen>
  );
}