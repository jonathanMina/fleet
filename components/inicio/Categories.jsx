import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { CATEGORIES } from '../../src/constants/datos';
export const Categories = () => {
  const [activeId, setActiveId] = useState('1'); // Para resaltar la seleccionada

  const renderItem = ({ item }) => {
    const isActive = item.id === activeId;

    return (
      <TouchableOpacity 
        style={styles.categoryItem} 
        onPress={() => setActiveId(item.id)}
      >
        <View style={[
          styles.iconContainer, 
          isActive && styles.activeIconContainer // Cambia el fondo si está activo
        ]}>
          <Text style={styles.iconText}>{item.icon}</Text>
        </View>
        <Text style={[
          styles.categoryName, 
          isActive && styles.activeCategoryName // Cambia el texto si está activo
        ]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={CATEGORIES}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  listPadding: {
    paddingHorizontal: 20, // Alineado con el buscador
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: '#F1F1F1',
  },
  activeIconContainer: {
    backgroundColor: '#FF4C29', // Tu naranja vibrante
    borderColor: '#FF4C29',
  },
  iconText: {
    fontSize: 30,
  },
  categoryName: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#ADADB8',
  },
  activeCategoryName: {
    color: '#082032', // Negro profundo para resaltar
    fontWeight: '800',
  },
});