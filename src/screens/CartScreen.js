import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen({ cart, setCart }) {
  
  const totalPagar = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);

  const handleStock = (itemName, delta) => {
    const nextCart = cart.map(item => {
      if (item.name === itemName) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    }).filter(item => item.quantity > 0);

    setCart([...nextCart]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Mi Carrito</Text>
      
      <FlatList
        data={cart}
        keyExtractor={(item, index) => `item-${item.name}-${index}`}
        contentContainerStyle={{ paddingBottom: 250 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.subtotal}>${item.price * item.quantity}</Text>
            </View>
            
            <View style={styles.row}>
              {/* BOTÓN IZQUIERDO: RESTAR O BASURA */}
              <TouchableOpacity 
                onPress={() => handleStock(item.name, -1)}
                activeOpacity={0.7}
              >
                {item.quantity > 1 ? (
                  <Ionicons name="remove-circle" size={35} color="#FF4757" />
                ) : (
                  <Ionicons name="trash-outline" size={35} color="#FF4757" />
                )}
              </TouchableOpacity>
              
              <Text style={styles.qtyText}>{item.quantity}</Text>
              
              {/* BOTÓN DERECHO: SUMAR */}
              <TouchableOpacity 
                onPress={() => handleStock(item.name, 1)}
                activeOpacity={0.7}
              >
                <Ionicons name="add-circle" size={35} color="#2ECC71" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Tu carrito está vacío</Text>}
      />

      <View style={styles.footer} key={totalPagar}>
        <View style={styles.totalBox}>
          <Text style={styles.totalTxt}>TOTAL:</Text>
          <Text style={styles.priceTxt}>${totalPagar}</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.btnVaciar} 
          onPress={() => setCart([])}
        >
          <Text style={styles.btnVaciarText}>VACIAR CARRITO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 32, fontWeight: '900', margin: 25, marginTop: 50 },
  item: { 
    flexDirection: 'row', 
    padding: 20, 
    backgroundColor: '#F9F9F9', 
    marginHorizontal: 20, 
    borderRadius: 20, 
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2
  },
  name: { fontSize: 17, fontWeight: '700' },
  subtotal: { color: '#2ECC71', fontWeight: 'bold', fontSize: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  qtyText: { fontSize: 22, fontWeight: '900', minWidth: 45, textAlign: 'center' },
  footer: { 
    position: 'absolute', 
    bottom: 80, 
    left: 0, 
    right: 0, 
    backgroundColor: '#FFF', 
    padding: 25, 
    borderTopWidth: 1, 
    borderColor: '#F1F1F1',
    elevation: 20
  },
  totalBox: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalTxt: { fontSize: 18, color: '#666', fontWeight: '600' },
  priceTxt: { fontSize: 30, fontWeight: '900', color: '#111' },
  btnVaciar: { backgroundColor: '#111', padding: 18, borderRadius: 15, alignItems: 'center' },
  btnVaciarText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 100, color: '#999', fontSize: 18 }
});