import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function CharacterListScreen({ navigation, characters }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.cardContent} 
              onPress={() => navigation.navigate('CharacterDetails', { char: item })}
            >
              <Image source={{ uri: item.imageUrl }} style={styles.avatar} />
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>{item.habilidades.substring(0, 20)}...</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => navigation.navigate('CharacterCreator', { characterToEdit: item })}
              style={styles.editBtn}
            >
              <Text style={{fontSize: 20}}></Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CharacterCreator')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A' },
  card: { flexDirection: 'row', backgroundColor: '#2A2A2A', margin: 10, borderRadius: 10, padding: 10, alignItems: 'center', justifyContent: 'space-between' },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15, borderWidth: 1, borderColor: '#DAA520' },
  name: { color: '#DAA520', fontSize: 18, fontWeight: 'bold' },
  sub: { color: '#AAA', fontSize: 12 },
  editBtn: { padding: 10 },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#8B0000', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { color: '#DAA520', fontSize: 30, fontWeight: 'bold' }
});
