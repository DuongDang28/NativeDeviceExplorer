import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

import NativeBatteryView from './NativeBatteryView';

interface Props {
  batteryLevel: number | null;
  isCharging: boolean | null;
}

const BatteryCard = ({batteryLevel, isCharging}: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Battery Information</Text>

      {batteryLevel !== null ? (
        <>
          <NativeBatteryView
            batteryLevel={batteryLevel}
            isCharging={isCharging ?? false}
            style={styles.nativeView}
          />

          <Text style={styles.percentage}>
            Battery Level: {Math.round(batteryLevel * 100)}%
          </Text>
        </>
      ) : (
        <Text style={styles.empty}>
          Press "Get Battery Level" to retrieve battery information.
        </Text>
      )}

      {isCharging !== null && (
        <Text style={styles.status}>
          {isCharging ? 'Currently charging' : 'Not charging'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 16,
  },
  nativeView: {
    width: 220,
    height: 80,
    alignSelf: 'center',
  },
  percentage: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#1D3557',
  },
  status: {
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '600',
    color: '#15803D',
  },
  empty: {
    color: '#94A3B8',
    fontSize: 14,
  },
});

export default BatteryCard;