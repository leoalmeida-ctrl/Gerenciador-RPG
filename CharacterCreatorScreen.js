import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Image, Alert } from 'react-native';

export default function CharacterCreatorScreen({ navigation, route, onSave }) {
  const [id, setId] = useState(null);
  const [name, setNome] = useState('');
  const [personalidade, setPersonalidade] = useState('');
  const [imageUrl, setImageUrl] = useState('https://via.placeholder.com/150');
  const [stats, setStats] = useState({ FOR: '10', DEX: '10', CON: '10', INT: '10', WIS: '10', CHA: '10' });

  useEffect(() => {
    if (route.params?.characterToEdit) {
      const char = route.params.characterToEdit;
      setId(char.id);
      setNome(char.name);
      setPersonalidade(char.habilidades);
      setImageUrl(char.imageUrl);
      setStats(char.stats);
    }
  }, [route.params]);

  const gerarImagemIA = () => {
    if (!personalidade) return Alert.alert("Erro", "Descreva a personalidade primeiro!");
    const prompt = encodeURIComponent(`fantasy rpg character portrait, ${personalidade}, digital art style`);
    setImageUrl(`https://pollinations.ai/p/${prompt}?width=512&height=512&seed=${Math.random()}`);
  };

  const handleSave = () => {
    if (!name) return Alert.alert("Erro", "O herói precisa de um nome!");
    onSave({ id, name, habilidades: personalidade, imageUrl, stats });
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={gerarImagemIA} style={styles.imageBox}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <Text style={styles.imageText}>✨ Gerar Arte com IA</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Nome do Herói:</Text>
      <TextInput style={styles.input} value={name} onChangeText={setNome} placeholder="Ex: Artorias" />

      <Text style={styles.label}>Personalidade:</Text>
      <TextInput style={[styles.input, {height: 60}]} multiline value={personalidade} onChangeText={setPersonalidade} placeholder="Ex: Valente e solitário..." />

      <Text style={styles.label}>Atributos:</Text>
      <View style={styles.statsGrid}>
        {Object.keys(stats).map(s => (
          <View key={s} style={styles.statItem}>
            <Text style={styles.statLabel}>{s}</Text>
            <TextInput style={styles.statInput} keyboardType="numeric" value={stats[s]} onChangeText={(v) => setStats({...stats, [s]: v})} />
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
        <Text style={styles.btnText}>{id ? "ATUALIZAR FICHA" : "SALVAR HERÓI"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1A', padding: 20 },
  imageBox: { alignItems: 'center', marginBottom: 20, borderWidth: 2, borderColor: '#DAA520', borderRadius: 10, padding: 10 },
  image: { width: 200, height: 200, borderRadius: 10 },
  imageText: { color: '#DAA520', marginTop: 5, fontWeight: 'bold' },
  label: { color: '#DAA520', fontWeight: 'bold', marginTop: 15 },
  input: { backgroundColor: '#FFF', borderRadius: 5, padding: 10, marginTop: 5 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 10 },
  statItem: { width: '30%', marginBottom: 10, alignItems: 'center' },
  statLabel: { color: '#FFF', fontSize: 12 },
  statInput: { backgroundColor: '#FFF', width: '100%', textAlign: 'center', borderRadius: 5, padding: 5 },
  btnSave: { backgroundColor: '#8B0000', padding: 15, borderRadius: 10, marginTop: 30, alignItems: 'center', borderWidth: 2, borderColor: '#DAA520' },
  btnText: { color: '#DAA520', fontWeight: 'bold', fontSize: 18 }
});
