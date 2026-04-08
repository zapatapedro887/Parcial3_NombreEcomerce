import React, { useState } from 'react';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [cart, setCart] = useState([]); // EL ESTADO ÚNICO

  return (
    <AppNavigator cart={cart} setCart={setCart} />
  );
}