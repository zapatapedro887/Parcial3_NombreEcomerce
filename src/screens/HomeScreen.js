import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* USANDO TU LOGO LOCAL */}
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        
        <Text style={styles.title}>Aura<Text style={{color: '#2ECC71'}}>Nature</Text></Text>
        <Text style={styles.subtitle}>Lleva tu entrenamiento al siguiente nivel</Text>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Productos')}>
          <Text style={styles.btnText}>VER CATÁLOGO</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, {backgroundColor: '#212529', marginTop: 15}]} onPress={() => navigation.navigate('Carrito')}>
          <Text style={styles.btnText}>MI CARRITO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  logo: { width: 180, height: 180, marginBottom: 20, resizeMode: 'contain' },
  title: { fontSize: 38, fontWeight: '900' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 40, textAlign: 'center' },
  btn: { backgroundColor: '#2ECC71', width: '100%', padding: 20, borderRadius: 15, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});