import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import RoleSelectScreen from './screens/RoleSelectScreen';
import ClientHomeScreen from './screens/ClientHomeScreen';
import ProfessionalHomeScreen from './screens/ProfessionalHomeScreen';
import ProfessionalOnboardingScreen from './screens/ProfessionalOnboardingScreen';
import BookAppointmentScreen from './screens/BookAppointmentScreen';
import AppointmentsListScreen from './screens/AppointmentsListScreen';
import ReceptionDashboardScreen from './screens/ReceptionDashboardScreen';
import PaymentScreen from './screens/PaymentScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); });
    return unsub;
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="RoleSelect" component={RoleSelectScreen} options={{ title: 'NoQ India' }} />
            <Stack.Screen name="ClientHome" component={ClientHomeScreen} />
            <Stack.Screen name="ProfessionalHome" component={ProfessionalHomeScreen} />
            <Stack.Screen name="ProOnboarding" component={ProfessionalOnboardingScreen} options={{ title: 'Complete Profile' }} />
            <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
            <Stack.Screen name="Appointments" component={AppointmentsListScreen} />
            <Stack.Screen name="Reception" component={ReceptionDashboardScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}