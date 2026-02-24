import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Timedisplay = ({ aktifMod }) => {
  const hour = Math.floor(aktifMod / 3600);
  const minute = Math.floor((aktifMod % 3600) / 60);
  const second = aktifMod % 60;

  const format = (val) => (val < 10 ? `0${val}` : val);

  return (
    <View>
      <Text style={styles.timeText}>
        {format(hour)}:{format(minute)}:{format(second)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  timeText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#e0e0e0', // Açık renk, koyu arka planda okunabilir
  },
});