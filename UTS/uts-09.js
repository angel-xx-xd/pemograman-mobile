import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View>
      <Text style={style.judul}> Logo Kampus</Text>
    </View>
  )
}

export const styles = StyleSheet.create({
  judul: {
    'fontSize': 24,
    'fontWeight': 'bold',
    marginTop: 16,
  },
});