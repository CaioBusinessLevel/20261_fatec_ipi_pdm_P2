import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Image, ScrollView, Alert } from 'react-native';

export default function App() {
  // Estados para a Busca por Nome 
  // Definidos como <any> para o TypeScript não acusar tipo 'never' ao buscar propriedades
  const [nomeBusca, setNomeBusca] = useState('');
  const [paisPorNome, setPaisPorNome] = useState<any>(null);

  // Estados para a Busca por Capital 
  const [capitalBusca, setCapitalBusca] = useState('');
  const [paisPorCapital, setPaisPorCapital] = useState<any>(null);

  // FUNÇÃO DE BUSCA POR NOME 
  
  const buscarPorNome = async () => {
    if (!nomeBusca.trim()) {
      Alert.alert('Erro', 'Por favor, digite o nome de um país.');
      return;
    }
    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${nomeBusca}`);
      if (!response.ok) {
        Alert.alert('Erro', 'País não encontrado.');
        setPaisPorNome(null);
        return;
      }
      const data = await response.json();                      
      if (data && data.length > 0) {
        setPaisPorNome(data[0]);
      } else {
        setPaisPorNome(null);
      }            
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível conectar à API.');
    }
  };
                            
  // FUNÇÃO DE BUSCA POR CAPITAL 
                                                                    
  const buscarPorCapital = async () => {
    if (!capitalBusca.trim()) {
      Alert.alert('Erro', 'Por favor, digite o nome de uma capital.');                                                    
      return;
    }
    try {
      const response = await fetch(`https://restcountries.com/v3.1/capital/${capitalBusca}`);
      if (!response.ok) {
        Alert.alert('Erro', 'País com esta capital não encontrado.');
        setPaisPorCapital(null);
        return;
      }
      const data = await response.json();
      if (data && data.length > 0) {
        setPaisPorCapital(data[0]);
      } else {
        setPaisPorCapital(null);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível conectar à API.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.tituloApp}>Info Países 🌍</Text>

      {/* --- BUSCA POR NOME --- */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>Busca por Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Brazil, Japan..."
          value={nomeBusca}
          onChangeText={setNomeBusca}
        />
        <Button title="Buscar por Nome" onPress={buscarPorNome} color="#2196F3" />

        {/* Renderização Condicional Segura com operador ternário */}
        {paisPorNome !== null && paisPorNome !== undefined ? (
          <View style={styles.resultado}>
            <Text style={styles.texto}>
              <Text style={styles.label}>Nome Comum: </Text>
              {paisPorNome.name && paisPorNome.name.common ? paisPorNome.name.common : ''}
            </Text>
            
            <Text style={styles.texto}>
              <Text style={styles.label}>Nome Oficial: </Text>
              {paisPorNome.name && paisPorNome.name.official ? paisPorNome.name.official : ''}
            </Text>
            
            <Text style={styles.texto}>
              <Text style={styles.label}>Nome em Russo: </Text>
              {paisPorNome.translations && paisPorNome.translations.rus && paisPorNome.translations.rus.official 
                ? paisPorNome.translations.rus.official 
                : ''}
            </Text>
            
            <Text style={styles.texto}>
              <Text style={styles.label}>Chave OpenStreetMap: </Text>
            </Text>
            <Text style={styles.link}>
              {paisPorNome.maps && paisPorNome.maps.openStreetMaps ? paisPorNome.maps.openStreetMaps : ''}
            </Text>
          </View>
        ) : null}
      </View>

      {/* --- BUSCA POR CAPITAL --- */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>Busca por Capital</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Washington, Paris..."
          value={capitalBusca}
          onChangeText={setCapitalBusca}
        />
        <Button title="Buscar por Capital" onPress={buscarPorCapital} color="#4CAF50" />

        {/* Renderização Condicional Segura com operador ternário */}
        {paisPorCapital !== null && paisPorCapital !== undefined ? (
          <View style={styles.resultado}>
            <Text style={styles.texto}>
              <Text style={styles.label}>Nome Oficial: </Text>
              {paisPorCapital.name && paisPorCapital.name.official ? paisPorCapital.name.official : ''}
            </Text>
            
            <Text style={styles.texto}>
              <Text style={styles.label}>Bandeira: </Text>
            </Text>
            
            {paisPorCapital.flags && paisPorCapital.flags.png ? (
              <Image 
                source={{ uri: paisPorCapital.flags.png }} 
                style={styles.bandeira} 
                resizeMode="contain"
              />
            ) : null}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  tituloApp: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
  },
  secao: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  resultado: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  texto: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
  },
  link: {
    fontSize: 12,
    color: '#0066cc',
    fontStyle: 'italic',
  },
  bandeira: {
    width: 150,
    height: 100,
    marginTop: 10,
    alignSelf: 'center',
  },
});