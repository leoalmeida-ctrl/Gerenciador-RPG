import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import CharacterListScreen from './CharacterListScreen';
import CharacterCreatorScreen from './CharacterCreatorScreen';
import CharacterDetailsScreen from './CharacterDetailsScreen';

const Stack = createStackNavigator();

export default function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem('@rpg_chars');
        if (saved !== null) setCharacters(JSON.parse(saved));
      } catch (e) { console.error("Erro ao carregar"); }
    };
    loadData();
  }, []);

  const saveCharacter = async (charData) => {
    try {
      let updatedList;
      const index = characters.findIndex(c => c.id === charData.id);

      if (index !== -1) {
        // MODO EDIÇÃO: Atualiza o existente
        updatedList = [...characters];
        updatedList[index] = charData;
      } else {
        // MODO CRIAÇÃO: Novo ID
        const newChar = { ...charData, id: Date.now().toString() };
        updatedList = [...characters, newChar];
      }

      setCharacters(updatedList);
      await AsyncStorage.setItem('@rpg_chars', JSON.stringify(updatedList));
    } catch (e) { console.error("Erro ao salvar"); }
  };

  const deleteCharacter = async (id) => {
    try {
      const updatedList = characters.filter(char => char.id !== id);
      setCharacters(updatedList);
      await AsyncStorage.setItem('@rpg_chars', JSON.stringify(updatedList));
    } catch (e) { console.error("Erro ao deletar"); }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ 
          headerStyle: { backgroundColor: '#8B0000', borderBottomWidth: 2, borderBottomColor: '#DAA520' }, 
          headerTintColor: '#DAA520',
          headerTitleStyle: { fontWeight: 'bold' } 
        }}>
        
        <Stack.Screen name="CharacterList" options={{ title: 'Meus Personagens' }}>
          {(props) => <CharacterListScreen {...props} characters={characters} />}
        </Stack.Screen>
        
        <Stack.Screen name="CharacterCreator" options={{ title: 'Forjar Personagem' }}>
          {(props) => <CharacterCreatorScreen {...props} onSave={saveCharacter} />}
        </Stack.Screen>

        <Stack.Screen name="CharacterDetails" options={{ headerShown: false }}>
          {(props) => <CharacterDetailsScreen {...props} onDelete={deleteCharacter} />}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
