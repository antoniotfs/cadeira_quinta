import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { ProfileForm } from '../app-example/components/ProfileForm';
import { ProfileImage } from '../app-example/components/ProfileImage';

export default function App() {
  const [nome, setNome] = useState('');
  const [currentImage, setCurrentImage] = useState('https://github.com/antoniotfs.png');

  const alternarFoto = () => {
    const foto1 = 'https://github.com/antoniotfs.png';
    const foto2 = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80';
    setCurrentImage(currentImage === foto1 ? foto2 : foto1);
  };

  const handleSave = () => {
    if(!nome) return Alert.alert("Ops!", "Digite um nome antes de salvar.");
    Alert.alert("Sucesso!", `Perfil de ${nome} atualizado!`);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <LinearGradient
        colors={['#E6F4FE', '#ffffff']}
        style={styles.gradientBackground}
      >
        <StatusBar barStyle="dark-content" />
        <View style={styles.card}>
          <ProfileImage url={currentImage} onPress={alternarFoto} />
          <ProfileForm nome={nome} setNome={setNome} onSave={handleSave} />
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    padding: 20,
  },
});