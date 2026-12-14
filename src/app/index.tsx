import * as Device from 'expo-device';
import { Platform, StyleSheet, TextInput, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <ThemedText type="title" style={styles.title}>🪜</ThemedText>
          <ThemedText type="title" style={styles.title}>
            Smallsteps
          </ThemedText>
          <ThemedText type="code" style={styles.code}>
          "Bigger goals, smaller steps."
          </ThemedText>
          <ThemedText type="text" style={styles.title}>
          What do you want to get done today?
          </ThemedText>
        </ThemedView>
        // testing
        <TextInput
        editable
        multiline
        numberOfLines={4}
        maxLength={40}
        style={styles.input}
        />
        <TouchableOpacity style={styles.button}>
        <Text style={styles.text}>Press Me</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,

  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  input: {
    margin: 12,
    width: 250,
    height: 250,
    padding: 10,
    borderColor: '#8a5a0c',
    borderWidth: 10,
    backgroundColor: "white"
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#8a5a0c',
    color: 'white',
    padding: 10,

  },
  text: {
    color: 'white',
  }
});
