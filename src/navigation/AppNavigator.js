import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProductStack({ cart, setCart }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Lista">
        {(props) => <ProductListScreen {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
      <Stack.Screen name="ProductDetail">
        {(props) => <ProductDetailScreen {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator({ cart, setCart }) {
  // Calculamos el total de items para el circulito rojo (badge)
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#2ECC71',
          tabBarStyle: { height: 70, paddingBottom: 10 }
        }}
      >
        <Tab.Screen 
          name="Inicio" 
          component={HomeScreen} 
          options={{ tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color} /> }}
        />
        <Tab.Screen 
          name="Productos" 
          options={{ tabBarIcon: ({color}) => <Ionicons name="fitness" size={24} color={color} /> }}
        >
          {() => <ProductStack cart={cart} setCart={setCart} />}
        </Tab.Screen>
        <Tab.Screen 
          name="Carrito"
          options={{ 
            tabBarIcon: ({color}) => <Ionicons name="cart" size={24} color={color} />,
            tabBarBadge: totalItems > 0 ? totalItems : null 
          }}
        >
          {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}