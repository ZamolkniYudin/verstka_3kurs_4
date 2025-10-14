import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import Header from './components/Header';
import ListItem from './components/ListItem';
import Form from './components/Form';

export default function App() {
  const [listOfItems, setListOfItems] = useState([
    { text: 'Купить молоко', key: '1' },
    { text: 'Помыть машину', key: '2' },
    { text: 'Сделать домашнее задание', key: '3' },
  ]);

  const addHandler = (text) => {
    setListOfItems((list) => {
      return [
        ...list,
        {
          text: text,
          key: Math.random().toString(36).substring(7),
        },
      ];
    });
  };

  const deleteHandler = (key) => {
    setListOfItems((list) => {
      return list.filter((listOfItems) => listOfItems.key !== key);
    });
  };

  return (
    <View style={styles.container}>
      <Header />
      <Form addHandler={addHandler} />
      <View style={styles.list}>
        <FlatList
          data={listOfItems}
          renderItem={({ item }) => (
            <ListItem el={item} deleteHandler={deleteHandler} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  list: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 20,
  },
});