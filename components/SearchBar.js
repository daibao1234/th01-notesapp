import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={21}
        color="#918B83"
      />

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm ghi chú..."
        placeholderTextColor="#A7A096"
        value={value}
        onChangeText={onChange}
        autoCorrect={false}
      />

      {value.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color="#A7A096"
          onPress={() => onChange('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 53,
    gap: 10,
    borderWidth: 1,
    borderColor: '#EAE4DB',
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#272522',
  },
});