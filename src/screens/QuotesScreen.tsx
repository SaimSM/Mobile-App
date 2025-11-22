// src/screens/QuotesScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';

type Quote = { text: string; author?: string };

export default function QuotesScreen() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      // free API with list of quotes
      const res = await axios.get('https://type.fit/api/quotes');
      const arr: Quote[] = res.data;
      const random = arr[Math.floor(Math.random() * arr.length)];
      setQuote(random);
    } catch (e) {
      console.warn(e);
      setQuote({ text: 'Keep going — small steps every day.', author: 'Unknown' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator /> : (
        <>
          <Text style={styles.text}>"{quote?.text}"</Text>
          <Text style={styles.author}>- {quote?.author ?? 'Unknown'}</Text>
          <View style={{ height: 16 }} />
          <Button title="New Quote" onPress={fetchQuote} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, textAlign: 'center', marginBottom: 10 },
  author: { fontWeight: '600', color: '#555' },
});
