import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ListItem = ({ el, deleteHandler }) => {
  return (
    <TouchableOpacity onPress={() => deleteHandler(el.key)}>
      <View style={styles.item}>
        <Text style={styles.text}>{el.text}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10,
    borderRadius: 5,
  },
  text: {
    fontSize: 18,
  },
});

export default ListItem;