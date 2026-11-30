import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function DaftarTugas() {
  const [tugas, setTugas] = useState(['Laporan Praktikum 3']);

  const tambahTugas = () => {
    //tugas.push('Revisi Laporan Praktikum 3');
    setTugas([...tugas, 'Revisi laporan Praktikum 3']);
  };

  return (
    <View>
      <Text>Jumlah tugas: {tugas.length}</Text>
      <Pressable onPress={tambahTugas}>
        <Text>Tambah tugas</Text>
      </Pressable>
      {tugas.map((item, index) => (
        <Text key={index}>{item}</Text>
      ))}
    </View>
  );
}