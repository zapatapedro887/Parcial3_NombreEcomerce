import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation }) {
  const products = [
    { 
      id: "1", 
      name: "Proteína Whey (2kg)", 
      price: 1350, 
      image: require("../../assets/proteina.jpg"), 
      description: "Proteína de suero de alta calidad." 
    },
    { 
      id: "2", 
      name: "Creatina Monohidratada", 
      price: 680, 
      image: require("../../assets/creatina.jpg"), 
      description: "Mejora tu fuerza y potencia." 
    },
    { 
      id: "3", 
      name: "BCAA Aminoácidos", 
      price: 520, 
      image: require("../../assets/bcc.jpg"), 
      description: "Recuperación muscular rápida." 
    },
    { 
      id: "4", 
      name: "Multivitamínico", 
      price: 399, 
      image: require("../../assets/multi.jpg"), 
      description: "90 cápsulas completas." 
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nuestro Catálogo</Text>
      </View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard 
            name={item.name} 
            price={item.price} 
            image={item.image} 
            description={item.description}
            navigation={navigation} 
          />
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { paddingHorizontal: 20, paddingTop: 40, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: '900' },
  list: { paddingHorizontal: 15, paddingBottom: 150 }
});