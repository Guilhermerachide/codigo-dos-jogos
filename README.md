estatatisticas.js

import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function Estatisticas({ descricao, visivel, setVisivel }) {
  // Estados para contadores e inputs
  const [curtidas, setCurtidas] = useState(0);
  const [comentariosContador, setComentariosContador] = useState(0);
  const [textoComentario, setTextoComentario] = useState('');
  const [favorito, setFavorito] = useState(false);

  // Função para curtir
  const handleCurtir = () => setCurtidas(curtidas + 1);

  // Função para descurtir (não deixa ficar menor que zero)
  const handleDescurtir = () => {
    if (curtidas > 0) {
      setCurtidas(curtidas - 1);
    }
  };

  // Função para favoritar
  const handleFavorito = () => setFavorito(!favorito);

  // Função para enviar o comentário
  const handleEnviarComentario = () => {
    if (textoComentario.trim() === '') {
      Alert.alert('Erro', 'Por favor, digite um comentário antes de enviar.');
      return;
    }
    setComentariosContador(comentariosContador + 1);
    setTextoComentario(''); // Limpa o campo
    Alert.alert('Sucesso', 'Comentário enviado com sucesso!');
  };

  return (
    <View style={styles.container}>
      {/* Botão Mostrar/Ocultar Descrição */}
      <TouchableOpacity 
        style={styles.botaoDescricao} 
        onPress={() => setVisivel(!visivel)}
      >
        <Text style={styles.textoBotao}>
          {visivel ? '👁️ Ocultar Descrição' : '👁️ Mostrar Descrição'}
        </Text>
      </TouchableOpacity>

      {/* Exibição Condicional da Descrição */}
      {visivel && <Text style={styles.descricaoText}>{descricao}</Text>}

      {/* Contadores e Botões de Interação */}
      <View style={styles.InteracoesContainer}>
        <Text style={styles.contadorTexto}>👍 {curtidas} | 💬 {comentariosContador} | {favorito ? '⭐ Favorito' : '❌ Não Favorito'}</Text>
      </View>

      <View style={styles.botoesLinha}>
        <TouchableOpacity style={[styles.botao, styles.btnCurtir]} onPress={handleCurtir}>
          <Text style={styles.textoBotao}>Curtir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.btnDescurtir]} onPress={handleDescurtir}>
          <Text style={styles.textoBotao}>Descurtir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.btnFavorito]} onPress={handleFavorito}>
          <Text style={styles.textoBotao}>{favorito ? 'Desfavoritar' : 'Favoritar'}</Text>
        </TouchableOpacity>
      </View>

      {/* Seção de Comentários */}
      <View style={styles.comentarioSessao}>
        <TextInput
          style={styles.input}
          placeholder="Digite um comentário..."
          value={textoComentario}
          onChangeText={setTextoComentario}
        />
        <TouchableOpacity style={styles.botaoEnviar} onPress={handleEnviarComentario}>
          <Text style={styles.textoBotao}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  botaoDescricao: {
    backgroundColor: '#6200ee',
    padding: 8,
    borderRadius: 5,
    marginBottom: 8,
    alignItems: 'center',
  },
  descricaoText: {
    fontSize: 14,
    color: '#444',
    fontStyle: 'italic',
    marginBottom: 10,
    lineHeight: 20,
  },
  InteracoesContainer: {
    marginBottom: 10,
  },
  contadorTexto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  botoesLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  botao: {
    flex: 1,
    padding: 8,
    borderRadius: 5,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  btnCurtir: { backgroundColor: '#4CAF50' },
  btnDescurtir: { backgroundColor: '#F44336' },
  btnFavorito: { backgroundColor: '#FFC107' },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  comentarioSessao: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
    backgroundColor: '#fff',
  },
  botaoEnviar: {
    backgroundColor: '#03A9F4',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginLeft: 8,
    height: 40,
    justifyContent: 'center',
  },
});

jogos.js

import React, { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import Estatisticas from './Estatisticas';

export default function Jogo({ nome, categoria, plataforma, imagem, data, descricao }) {
  // Controle local para mostrar/ocultar descrição
  const [visivel, setVisivel] = useState(false);

  return (
    <View style={styles.card}>
      <Image source={{ uri: imagem }} style={styles.imagem} />
      
      <View style={styles.infoContainer}>
        <Text


App.js

import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, StatusBar } from 'react-native';
import Jogo from './componentes/Jogo';

export default function App() {
  // Array contendo exatamente 20 jogos informados por ID
  const listaJogos = [
    { id: '1', nome: 'Minecraft', categoria: 'Sandbox', plataforma: 'PC', descricao: 'Jogo de construção em mundo aberto.', imagem: 'https://picsum.photos', data: '01/06/2026' },
    { id: '2', nome: 'The Witcher 3', categoria: 'RPG', plataforma: 'PS5 / PC', descricao: 'Caçada aos monstros em um mundo devastado.', imagem: 'https://picsum.photos', data: '19/05/2015' },
    { id: '3', nome: 'GTA V', categoria: 'Ação/Aventura', plataforma: 'Xbox / PS5 / PC', descricao: 'Vida ao crime em Los Santos.', imagem: 'https://picsum.photos', data: '17/09/2013' },
    { id: '4', nome: 'Elden Ring', categoria: 'RPG/Soulslike', plataforma: 'PS5 / Xbox', descricao: 'Desbrave as Terras Intermédias.', imagem: 'https://picsum.photos', data: '25/02/2022' },
    { id: '5', nome: 'Zelda: Tears of the Kingdom', categoria: 'Aventura', plataforma: 'Nintendo Switch', descricao: 'Explore os céus e terras de Hyrule.', imagem: 'https://picsum.photos', data: '12/05/2023' },
    { id: '6', nome: 'Valorant', categoria: 'FPS', plataforma: 'PC', descricao: 'Tiro tático de precisão 5v5.', imagem: 'https://picsum.photos', data: '02/06/2020' },
    { id: '7', nome: 'FIFA 26', categoria: 'Esporte', plataforma: 'PS5 / Xbox / PC', descricao: 'O simulador de futebol do ano.', imagem: 'https://picsum.photos', data: '28/09/2025' },
    { id: '8', nome: 'Cyberpunk 2077', categoria: 'Ficção Científica', plataforma: 'PC / PS5', descricao: 'Mercenários na megalópole Night City.', imagem: 'https://picsum.photos', data: '10/12/2020' },
    { id: '9', nome: 'Among Us', categoria: 'Casual', plataforma: 'Mobile / PC', descricao: 'Descubra quem é o impostor na nave.', imagem: 'https://picsum.photos', data: '15/06/2018' },
    { id: '10', nome: 'God of War Ragnarok', categoria: 'Ação', plataforma: 'PS5', descricao: 'Kratos e Atreus na mitologia nórdica.', imagem: 'https://picsum.photos', data: '09/11/2022' },
    { id: '11', nome: 'Red Dead Redemption 2', categoria: 'Faroeste', plataforma: 'Xbox / PS4 / PC', descricao: 'A saga épica fora da lei americana.', imagem: 'https://picsum.photos', data: '26/10/2018' },
    { id: '12', nome: 'Hollow Knight', categoria: 'Metroidvania', plataforma: 'PC / Switch', descricao: 'Aventura clássica em um reino em ruínas.', imagem: 'https://picsum.photos', data: '24/02/2017' },
    { id: '13', nome: 'League of Legends', categoria: 'MOBA', plataforma: 'PC', descricao: 'Batalha estratégica em equipes na Summoners Rift.', imagem: 'https://picsum.photos', data: '27/10/2009' },
    { id: '14', nome: 'Stardew Valley', categoria: 'Simulação', plataforma: 'Mobile / PC / Switch', descricao: 'Monte e administre a sua própria fazenda.', imagem: 'https://picsum.photos', data: '26/02/2016' },
    { id: '15', nome: 'Resident Evil 4 Remake', categoria: 'Terror', plataforma: 'PS5 / PC', descricao: 'Leon resgatando a filha do presidente.', imagem: 'https://picsum.photos', data: '24/03/2023' },
    { id: '16', nome: 'Rocket League', categoria: 'Carros/Futebol', plataforma: 'Todos', descricao: 'Futebol caótico com carros turbinados.', imagem: 'https://picsum.photos', data: '07/07/2015' },
    { id: '17', nome: 'Counter-Strike 2', categoria: 'FPS', plataforma: 'PC', descricao: 'O clássico jogo de tiro competitivo.', imagem: 'https://picsum.photos', data: '27/09/2023' },
    { id: '18', nome: 'Forza Horizon 5', categoria: 'Corrida', plataforma: 'Xbox / PC', descricao: 'Corridas em um festival no México.', imagem: 'https://picsum.photos', data: '09/11/2021' },
    { id: '19', nome: 'Hades', categoria: 'Roguelike', plataforma: 'Switch / PC / PS5', descricao: 'Batalhe para fugir do submundo grego.', imagem: 'https://picsum.photos', data: '17/09/2020' },
    { id: '20', nome: 'Spider-Man 2', categoria: 'Herói / Ação', plataforma: 'PS5', descricao: 'Balance por Nova York como Peter e Miles.', imagem: 'https://picsum.photos', data: '20/10/2023' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎮 Catálogo de Jogos</Text>
      </View>

      {/* Requisito 1: Uso da FlatList para otimização */}
      <FlatList
        data={listaJogos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Jogo
            nome={item.nome}
            categoria={item.categoria}
            plataforma={item.plataforma}
            imagem={item.imagem}
            data={item.data}
            descricao={item.descricao}
          />
        )}
        contentContainerStyle={styles.listaContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  listaContainer: {
    padding: 15,
  },
});
# codigo-dos-jogos
