import * as Device from 'expo-device';
import {useState, useEffect} from 'react';
import { Platform, StyleSheet, TextInput, Text, TouchableOpacity, View, FlatList } from 'react-native';
import { supabase } from './lib/supabase';
import { SafeAreaView } from 'react-native-safe-area-context';
import { generateText } from 'ai';
import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { GoogleGenAI } from '@google/genai';
import { anthropic } from "@ai-sdk/anthropic";


type Instrument = {
  id: numberOfLines
  name: string
}


export default function HomeScreen() {

  const [userResponse, setUserResponse] = useState('');
  const [instruments, setInstruments] = useState<Instrument[]>([])
  const [error, setError] = useState<string | null>(null)


  useEffect(() => {
    getInstruments()
  }, [])


  async function getInstruments() {
    const { data, error } = await supabase.from('instruments').select()
    if (error) {
      setError(error.message)
      return
    }
    setInstruments(data ?? [])
  }

  if (error) {
    return (
      <View style={styles.container}>
      <Text>Error loading instruments: {error}</Text>
      </View>
    )
  }

  return (
    <ThemedView style={styles.container}>
    <SafeAreaView style={styles.safeArea}>
    <Text style={styles.title}>🪜</Text>

    <Text style={styles.title}>Smallsteps</Text>
    <Text style={styles.heading}>Bigger goals, smaller steps</Text>

    <FlatList
    data={instruments}
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
    />

    <TextInput
    editable
    multiline
    numberOfLines={4}
    maxLength={40}
    style={styles.input}
    value={userResponse}
    onChangeText={setUserResponse}
    />
    <TouchableOpacity style={styles.button}>
    <Text style={styles.text}>SUBMIT</Text>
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
    color: 'white',
    fontSize: 60,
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
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    color: 'white',
  },
  input: {
    margin: 12,
    width: 250,
    height: 10,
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
  heading: {
    color: 'white',
  }});



