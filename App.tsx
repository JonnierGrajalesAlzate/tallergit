import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>JonnierCrack</Text>
      <Text>Este mensaje viene de una rama feature</Text>
      <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque ea saepe facere architecto quidem officia fuga iste aliquam modi quae aspernatur nisi repellendus, praesentium doloribus incidunt molestias. Assumenda, laboriosam nam.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
