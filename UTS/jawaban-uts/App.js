import {View,  Text,  TextInput,  Button,  StyleSheet} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.judul}>Hello RRQ Kairi!</Text>

      <Text style={styles.subjudul}>
        Hitung Luas Persegi Panjang
      </Text>

      <Text>Panjang</Text>

      <TextInput
        placeholder="Input Panjang"
        style={styles.input}
      />

      <Text>Lebar</Text>

      <TextInput
        placeholder="Input Lebar"
        style={styles.input}
      />

      <Button
        title="Hitung"
        onPress={() => alert("Luas Persegi Panjang")}
      />

      <Text style={styles.hasil}>
      Luas Persegi Panjang: 10 m2
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  judul: {
    fontSize: 22,
    marginBottom: 20
  },

  subjudul: {
    fontSize: 18,
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 20
  },

  hasil: {
    marginTop: 20
  }
});