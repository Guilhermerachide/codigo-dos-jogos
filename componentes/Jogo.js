import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Estatisticas from './Estatisticas';

export default function Jogo({ nome, categoria, plataforma, imagem, data, descricao }) {
  // Estado para alternar a exibição da descrição do jogo
  const [exibirDescricao, setExibirDescricao] = useState(false);

  return (
    <View style={styles.card}>
      {/* Imagem de Capa */}
      <Image source={{ uri: imagem }} style={styles.imagem} />

      {/* Informações Principais */}
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{nome}</Text>
        <Text style={styles.subtitulo}>📂 Categoria: {categoria}</Text>
        <Text style={styles.subtitulo}>🎮 Plataforma: {plataforma}</Text>
        <Text style={styles.subtitulo}>📅 Lançamento: {data}</Text>

        {/* Botão para Mostrar/Ocultar descrição */}
        <TouchableOpacity 
          style={styles.botaoToggle} 
          onPress={() => setExibirDescricao(!exibirDescricao)}
        >
          <Text style={styles.textoToggle}>
            {exibirDescricao ? '🔼 Ocultar Descrição' : '🔽 Mostrar Descrição'}
          </Text>
        </TouchableOpacity>

        {/* Exibição Condicional da Descrição */}
        {exibirDescricao && (
          <Text style={styles.descricao}>{descricao}</Text>
        )}

        {/* Componente Filho de Estatísticas */}
        <Estatisticas />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    marginHorizontal: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  imagem: {
    width: '100%',
    height: 180,
  },
  infoContainer: {
    padding: 15,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 3,
  },
  botaoToggle: {
    marginVertical: 10,
    backgroundColor: '#ecf0f1',
    padding: 6,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoToggle: {
    color: '#34495e',
    fontWeight: '600',
    fontSize: 13,
  },
  descricao: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    backgroundColor: '#fdfefe',
    padding: 8,
    borderRadius: 5,
    borderLeftWidth: 3,
    borderLeftColor: '#3498db',
    marginBottom: 10,
  },
});
