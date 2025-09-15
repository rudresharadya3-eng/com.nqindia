import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

export default function PaymentScreen({ route }) {
  const { url } = route.params;
  return (
    <View style={{ flex: 1 }}>
      <WebView source={{ uri: url }} startInLoadingState renderLoading={() => (
        <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
          <ActivityIndicator />
        </View>
      )} />
    </View>
  );
}

// (Add to dependencies: react-native-webview)

//