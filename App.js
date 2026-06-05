import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, StatusBar } from 'react-native';
import Jogo from './componentes/Jogo';

export default function App() {
  // Lista com exatamente 20 jogos simulados
  const listaJogos = [
    { id: '1', nome: 'Minecraft', categoria: 'Sandbox', plataforma: 'PC', descricao: 'Jogo de construção e exploração em mundo aberto feito de blocos.', imagem: 'https://picsum.photos', data: '01/06/2026' },
    { id: '2', nome: 'The Witcher 3', categoria: 'RPG', plataforma: 'PS5 / Xbox', descricao: 'A caçada histórica do bruxo Geralt de Rívia em um mundo fantástico.', imagem: 'https://picsum.photos', data: '19/05/2015' },
    { id: '3', nome: 'GTA V', categoria: 'Ação/Aventura', plataforma: 'Multiplataforma', descricao: 'Três criminosos combinam esforços para realizar grandes assaltos.', imagem: 'https://picsum.photos', data: '17/09/2013' },
    { id: '4', nome: 'Elden Ring', categoria: 'Souls-like', plataforma: 'PC / Consoles', descricao: 'Explore as Terras Intermédias e reivindique o poder do Anel Prístino.', imagem: 'https://picsum.photos', data: '25/02/2022' },
    { id: '5', nome: 'Zelda: Breath of the Wild', categoria: 'Aventura', plataforma: 'Nintendo Switch', descricao: 'Viaje pelos campos e montanhas de Hyrule para descobrir o reino arruinado.', imagem: 'https://picsum.photos', data: '03/03/2017' },
    { id: '6', nome: 'Cyberpunk 2077', categoria: 'RPG / Tiro', plataforma: 'PC / Consoles', descricao: 'Uma história de aventura de ação de mundo aberto vivida em Night City.', imagem: 'https://picsum.photos', data: '10/12/2020' },
    { id: '7', nome: 'Red Dead Redemption 2', categoria: 'Ação / Velho Oeste', plataforma: 'PC / Consoles', descricao: 'A saga épica da vida no coração implacável dos Estados Unidos.', imagem: 'https://picsum.photos', data: '26/10/2018' },
    { id: '8', nome: 'God of War Ragnarök', categoria: 'Ação', plataforma: 'PS4 / PS5', descricao: 'Kratos e Atreus devem viajar pelos Nove Reinos em busca de respostas.', imagem: 'https://picsum.photos', data: '09/11/2022' },
    { id: '9', nome: 'Hades', categoria: 'Roguelike', plataforma: 'Multiplataforma', descricao: 'Desafie o deus dos mortos enquanto batalha para sair do Submundo.', imagem: 'https://picsum.photos', data: '17/09/2020' },
    { id: '10', nome: 'Among Us', categoria: 'Casual / Festa', plataforma: 'Mobile / PC', descricao: 'Descubra os impostores a bordo da nave antes que seja tarde demais.', imagem: 'https://picsum.photos', data: '15/06/2018' },
    { id: '11', nome: 'Valorant', categoria: 'FPS Tático', plataforma: 'PC', descricao: 'Confronte seus inimigos com habilidades mágicas e armas de fogo rápidas.', imagem: 'https://picsum.photos', data: '02/06/2020' },
    { id: '12', nome: 'Stardew Valley', categoria: 'Simulação', plataforma: 'Multiplataforma', descricao: 'Crie a fazenda dos seus sonhos e viva da terra nesta nova vida rural.', imagem: 'https://picsum.photos', data: '26/02/2016' },
    { id: '13', nome: 'Forza Horizon 5', categoria: 'Corrida', plataforma: 'PC / Xbox', descricao: 'Explore as paisagens vibrantes e em constante evolução do México.', imagem: 'https://picsum.photos', data: '09/11/2021' },
    { id: '14', nome: 'FIFA 23', categoria: 'Esportes', plataforma: 'Multiplataforma', descricao: 'O jogo do mundo traz o maior torneio de futebol do planeta diretamente para as telas.', imagem: 'https://picsum.photos', data: '27/09/2022' },
    { id: '15', nome: 'Portal 2', categoria: 'Quebra-cabeça', plataforma: 'PC / Consoles', descricao: 'Use portais para resolver testes científicos em laboratórios abandonados.', imagem: 'https://picsum.photos', data: '18/04/2011' },
    { id: '16', nome: 'Terraria', categoria: 'Sandbox / RPG', plataforma: 'Multiplataforma', descricao: 'Cave, lute, explore e construa em um vasto mundo gerado proceduralmente.', imagem: 'https://picsum.photos', data: '16/05/2011' },
    { id: '17', nome: 'Resident Evil 4 Remake', categoria: 'Terror / Ação', plataforma: 'PC / Consoles', descricao: 'Leon S. Kennedy deve resgatar a filha do presidente americano na Europa.', imagem: 'https://picsum.photos', data: '24/03/2023' },
    { id: '18', nome: 'Hollow Knight', categoria: 'Metroidvania', plataforma: 'Multiplataforma', descricao: 'Explore um reino em ruínas habitado por insetos e heróis esquecidos.', imagem: 'https://picsum.photos', data: '24/02/2017' },
    { id: '19', nome: 'Counter-Strike 2', categoria: 'FPS', plataforma: 'PC', descricao: 'A evolução do jogo de tiro em primeira pessoa competitivo mais famoso do mundo.', imagem: 'https://picsum.photos', data: '27/09/2023' },
    { id: '20', nome: 'Doom Eternal', categoria: 'Ação / Tiro', plataforma: 'Multiplataforma', descricao: 'As forças do inferno invadiram a Terra. Vire o carrasco e salve a humanidade.', imagem: 'https://picsum.photos', data: '20/03/2020' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>🎯 Catálogo de Jogos</Text>
      </View>
      
      {/* Implementação Obrigatória da FlatList */}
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
  container: {
    flex: 1,
    backgroundColor: '#f0f3f4',
  },
  header: {
    padding: 20,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
  },
  headerTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  listaContainer: {
    paddingBottom: 20,
  },
});
