import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function CharacterDetailsScreen({ navigation, route, onDelete }) {
  const { char } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: char.imageUrl }} style={styles.headerImage} />
      
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{char.name}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('CharacterCreator', { characterToEdit: char })}>
            <Text style={{fontSize: 25}}>✏️</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>🎭 Personalidade</Text>
        <Text style={styles.bio}>{char.habilidades}</Text>

        <Text style={styles.sectionTitle}>📊 Atributos</Text>
        <View style={styles.statsGrid}>
          {Object.entries(char.stats).map(([key, val]) => (
            <View key={key} style={styles.statBox}>
              <Text style={styles.statKey}>{key}</Text>
              <Text style={styles.statVal}>{val}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.deleteBtn} 
          onPress={() => { onDelete(char.id); navigation.goBack(); }}
        >
          <Text style={styles.deleteText}>EXCLUIR PERSONAGEM</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>VOLTAR</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A' },
  headerImage: { width: '100%', height: 350 },
  info: { padding: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: '#DAA520', fontSize: 32, fontWeight: 'bold' },
  sectionTitle: { color: '#DAA520', fontSize: 18, marginTop: 20, borderBottomWidth: 1, borderBottomColor: '#333' },
  bio: { color: '#FFF', marginTop: 10, fontStyle: 'italic' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15 },
  statBox: { width: '30%', backgroundColor: '#2A2A2A', margin: 5, padding: 10, borderRadius: 5, alignItems: 'center' },
  statKey: { color: '#AAA', fontSize: 10 },
  statVal: { color: '#DAA520', fontSize: 18, fontWeight: 'bold' },
  deleteBtn: { marginTop: 40, padding: 15, backgroundColor: '#400', borderRadius: 5, alignItems: 'center' },
  deleteText: { color: '#F00', fontWeight: 'bold' },
  backBtn: { marginTop: 10, padding: 15, alignItems: 'center' },
  backText: { color: '#DAA520' }
});
