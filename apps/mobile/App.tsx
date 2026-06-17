import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

const status = {
  label: 'Regulado',
  color: '#1F9D55',
  risk: 0.18,
  confidence: 0.72,
};

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Text style={styles.title}>AutoREG-TEA</Text>
        <View style={[styles.statusPanel, { borderColor: status.color }]}>
          <View style={[styles.signal, { backgroundColor: status.color }]} />
          <Text style={styles.statusText}>{status.label}</Text>
          <Text style={styles.metric}>Riesgo actual: {Math.round(status.risk * 100)}%</Text>
          <Text style={styles.metric}>Confianza: {Math.round(status.confidence * 100)}%</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Variables iniciales</Text>
          <Text style={styles.item}>FC, HRV, actividad, audio, contexto y feedback.</Text>
          <Text style={styles.item}>La alerta siempre requiere validacion del cuidador.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  container: {
    flex: 1,
    padding: 24,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1C2430',
  },
  statusPanel: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 20,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  signal: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  statusText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C2430',
  },
  metric: {
    fontSize: 16,
    color: '#4B5563',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C2430',
  },
  item: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
});
