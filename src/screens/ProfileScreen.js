import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mi Perfil</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={100} color="#DEE2E6" />
        </View>
        <Text style={styles.userName}>Juan Pérez</Text>
        <Text style={styles.userEmail}>juan.fitness@email.com</Text>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="receipt-outline" size={24} color="#343A40" />
          <Text style={styles.menuText}>Mis Pedidos</Text>
          <Ionicons name="chevron-forward" size={20} color="#ADB5BD" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="location-outline" size={24} color="#343A40" />
          <Text style={styles.menuText}>Direcciones de envío</Text>
          <Ionicons name="chevron-forward" size={20} color="#ADB5BD" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={24} color="#343A40" />
          <Text style={styles.menuText}>Configuración</Text>
          <Ionicons name="chevron-forward" size={20} color="#ADB5BD" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
          <Ionicons name="log-out-outline" size={24} color="#FF4757" />
          <Text style={[styles.menuText, { color: '#FF4757' }]}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, paddingTop: 20 },
  title: { fontSize: 32, fontWeight: '800', color: '#212529' },
  profileCard: { 
    backgroundColor: '#FFF', 
    margin: 20, 
    padding: 30, 
    borderRadius: 25, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5
  },
  avatarContainer: { marginBottom: 15 },
  userName: { fontSize: 22, fontWeight: '700', color: '#212529' },
  userEmail: { fontSize: 14, color: '#6C757D', marginTop: 5 },
  menuContainer: { backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 20, paddingVertical: 10 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F1F3F5' 
  },
  menuText: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '600', color: '#343A40' }
});