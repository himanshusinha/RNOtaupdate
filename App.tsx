import { View, Text } from 'react-native';
import React from 'react';
import { withStallion } from 'react-native-stallion';

const App = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'purple',
      }}
    >
      <Text>App</Text>
      <Text style={{ fontSize: 30, fontWeight: 'bold', color: 'white' }}>
        Add new update in these text
      </Text>
    </View>
  );
};

export default withStallion(App);
