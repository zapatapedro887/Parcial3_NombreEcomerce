import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductDetailScreen({ route, navigation, cart, setCart }) {
  const { name, price, image, description } = route.params;

  const agregar = () => {
    const existe = cart.find(i => i.name === name);
    if (existe) {
      setCart(cart.map(i => i.name === name ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { name, price, image, quantity: 1 }]);
    }
    navigation.navigate('Carrito');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.imgContainer}>
          <Image source={image} style={styles.img} />
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.price}>${price}</Text>
          <Text style={styles.desc}>{description}</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.btn} onPress={agregar}>
          <Ionicons name="cart" size={24} color="#FFF" />
          <Text style={styles.btnText}>Añadir al carrito</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  imgContainer: { backgroundColor: '#F5F5F5', padding: 40, alignItems: 'center' },
  img: { width: 250, height: 250, resizeMode: 'contain' },
  info: { padding: 30 },
  title: { fontSize: 28, fontWeight: '900' },
  price: { fontSize: 24, color: '#2ECC71', fontWeight: 'bold', marginVertical: 10 },
  desc: { fontSize: 16, color: '#666', lineHeight: 24 },
  footer: { padding: 20, borderTopWidth: 1, borderColor: '#EEE' },
  btn: { backgroundColor: '#111', padding: 20, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});