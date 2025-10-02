import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>"See more in less. Share it with Snippix."</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9A299',
    justifyContent: 'center',
    alignItems: 'center', 
  },
  text: {
    color: '#000000',
    fontSize: 20,
  },
});
