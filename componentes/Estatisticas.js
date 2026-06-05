import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';

export default function Estatisticas() {
  // Estados para as curtidas, favoritos e comentários
  const [curtidas, setCurtidas] = useState(0);
  const [favoritado, setFavoritado] = useState(false);
  const [totalComentarios, setTotalComentarios] = useState(0);
  const [textoComentario, setTextoComentario] = useState('');

  // Função para curtir
  const doarCurtida = () => setCurtidas(curtidas + 1);

  // Função para descurtir (impede valores negativos)
  const removerCurtida = () => {
    if (curtidas > 0) {
      setCurtidas(curtidas - 1);
    }
  };

  // Alternar estado de favorito
  const alternarFavorito = () => setFavoritado(!favoritado);

  // Enviar comentário
  const enviarComentario = () => {
    if (textoComentario.trim() === '') {
      Alert.alert('Erro', 'Por favor, digite um comentário antes de enviar.');
      return;
    }
    setTotalComentarios(totalComentarios + 1);
    setTextoComentario('');
    Alert.alert('Sucesso', 'Seu comentário foi enviado com sucesso!');
  };

  return (
    <View style={styles.container}>
      {/* Indicadores Visuais */}
      <View style={styles.row}>
        <Text style={styles.contador}>👍 {curtidas} Curtidas</Text>
        <Text style={styles.contador}>💬 {totalComentarios} Comentários</Text>
        <Text style={styles.contador}>{favoritado ? '⭐ Favoritado' : '❌ Não Favoritado'}</Text>
      </View>

      {/* Botões de Ação */}
      <View style={styles.rowBotoes}>
        <TouchableOpacity style={[styles.botao, styles.btnSucesso]} onPress={doarCurtida}>
          <Text style={styles.textoBotao}>Curtir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.btnErro]} onPress={removerCurtida}>
          <Text style={styles.textoBotao}>Descurtir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.btnAviso]} onPress={alternarFavorito}>
          <Text style={styles.textoBotao}>{favoritado ? 'Desfavoritar' : 'Favoritar'}</Text>
        </TouchableOpacity>
      </View>

      {/* Área de Comentários */}
      <View style={styles.secaoComentario}>
        <TextInput
          style={styles.input}
          placeholder="Digite um comentário..."
          value={textoComentario}
          onChangeText={setTextoComentario}
        />
        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarComentario}>
          <Text style={styles.textoBotao}>Comentar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  contador: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555',
  },
  rowBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  botao: {
    flex: 1,
    padding: 8,
    borderRadius: 5,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  btnSucesso: { backgroundColor: '#2ecc71' },
  btnErro: { backgroundColor: '#e74c3c' },
  btnAviso: { backgroundColor: '#f1c40f' },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  secaoComentario: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 35,
    backgroundColor: '#fff',
    marginRight: 5,
  },
  botaoEnviar: {
    backgroundColor: '#3498db',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    justifyContent: 'center',
  },
});

