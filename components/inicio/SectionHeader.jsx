import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export const SectionHeader = ({ title, subtitle, onPress }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      
      {onPress && (
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.seeAll}>Ver más</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  seeAll: {
    color: '#3498db',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SectionHeader;