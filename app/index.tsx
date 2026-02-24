import { Stack } from 'expo-router';
import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { Timedisplay } from '../component/timedisplay';
import { Audio } from 'expo-av';
import { useKeepAwake } from 'expo-keep-awake';

export default function Index() {
  useKeepAwake();

  // Sabit mod süreleri (saniye cinsinden)
  const ucsaat = 10800;
  const birsaat = 3600;

  // State'ler
  const [aktifMod, setAktifMod] = useState(ucsaat);
  const [acmaKapama, setAcmaKapama] = useState(false);

  // Ses çalma fonksiyonu
  const sesCal = async (dosya) => {
    try {
      const { sound } = await Audio.Sound.createAsync(dosya);
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) sound.unloadAsync();
      });
    } catch (error) {
      console.log('Ses çalınamadı:', error);
    }
  };

  // Sıfırlama fonksiyonu
  const sifirla = () => {
    setAcmaKapama(false);
    setAktifMod(ucsaat);
  };

  // Zamanlayıcı effect'i
  useEffect(() => {
    let interval = null;

    if (acmaKapama && aktifMod > 0) {
      interval = setInterval(() => {
        setAktifMod((onceki) => {
          const yeniSure = onceki - 1;

          // Belirli sürelerde ses uyarıları
          if (yeniSure === 10799) sesCal(require('../assets/start.mp3'));
          if (yeniSure === 7200) sesCal(require('../assets/2_hours_left.mp3'));
          if (yeniSure === 3599) sesCal(require('../assets/1_hour_left.mp3'));
          if (yeniSure === 1800) sesCal(require('../assets/30_mins_left.mp3'));
          if (yeniSure === 300) sesCal(require('../assets/5_mins_left.mp3'));
          if (yeniSure === 0) sesCal(require('../assets/finish.mp3'));
          return yeniSure;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [acmaKapama, aktifMod]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      {/* Zaman Göstergesi */}
      <View style={styles.timeContainer}>
        <Timedisplay aktifMod={aktifMod} />
      </View>

      {/* Kontrol Butonları */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, acmaKapama ? styles.buttonDurdur : styles.buttonBaslat]}
          onPress={() => setAcmaKapama(!acmaKapama)}
        >
          <Text style={styles.buttonText}>{acmaKapama ? 'DURDUR' : 'BAŞLAT'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={sifirla}>
          <Text style={styles.buttonText}>SIFIRLA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => setAktifMod(birsaat)}>
          <Text style={styles.buttonText}>1 SAAT</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => setAktifMod(ucsaat)}>
          <Text style={styles.buttonText}>3 SAAT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Koyu arka plan
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  timeContainer: {
    marginBottom: 50,
    alignItems: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#1e1e1e',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  buttonBaslat: {
    backgroundColor: '#2a4d2a', // Başlat için koyu yeşil ton
  },
  buttonDurdur: {
    backgroundColor: '#5a2a2a', // Durdur için koyu kırmızı ton
  },
  buttonText: {
    color: '#e0e0e0',
    fontSize: 18,
    fontWeight: '600',
  },
});