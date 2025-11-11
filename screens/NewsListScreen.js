import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const NewsListScreen = ({ navigation }) => {

  const newsData = [
    { id: '1', title: 'React Native 1.0 выпущен!', content: 'Полное содержание новости 1...', author: 'John Doe', date: '2024-01-15' },
    { id: '2', title: 'Новые возможности JavaScript', content: 'Полное содержание новости 2...', author: 'Jane Smith', date: '2024-01-14' },
    { id: '3', title: 'Искусственный интеллект в разработке', content: 'Полное содержание новости 3...', author: 'Mike Johnson', date: '2024-01-13' },
    { id: '4', title: 'Веб-разработка в 2024 году', content: 'Полное содержание новости 4...', author: 'Sarah Wilson', date: '2024-01-12' },
    { id: '5', title: 'Мобильные тренды года', content: 'Полное содержание новости 5...', author: 'Alex Brown', date: '2024-01-11' },
  ];

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() => navigation.navigate('NewsDetail', {
        id: item.id,
        title: item.title,
        content: item.content,
        author: item.author,
        date: item.date
      })}
    >
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsMeta}>{item.author} • {item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Последние новости</Text>
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  newsItem: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  newsMeta: {
    fontSize: 12,
    color: '#666',
  },
});

export default NewsListScreen;