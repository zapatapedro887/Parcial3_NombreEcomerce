import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({ name, price, image, description, navigation }) {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetail', { name, price, image, description })}
    >
      {/* Contenedor de la Imagen */}
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} />
      </View>

      {/* Contenedor de la Información */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.price}>${price}</Text>
        
        <View style={styles.footerCard}>
          <Text style={styles.viewMore}>Ver detalle</Text>
          <Ionicons name="chevron-forward-circle" size={24} color="#212529" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    flexDirection: 'row',
    padding: 12,
    marginBottom: 16,
    // Sombras para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    // Sombras para Android
    elevation: 4,
  },
  imageContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    padding: 5,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
    resizeMode: 'contain',
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 15,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2ECC71', // Verde éxito
  },
  footerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  viewMore: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6C757D',
    textTransform: 'uppercase',
  },
});