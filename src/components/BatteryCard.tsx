
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

import NativeBatteryView from './NativeBatteryView';

interface Props {
  batteryLevel: number | null;
  isCharging: boolean | null;
}

const BatteryCard = ({batteryLevel, isCharging}: Props) => {
  const percentage =
    batteryLevel !== null
      ? Math.round(batteryLevel * 100)
      : null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Battery Information</Text>

      {batteryLevel !== null ? (
        <>
          {Platform.OS === 'android' && isCharging !== null ? (
            <NativeBatteryView
              batteryLevel={batteryLevel}
              isCharging={isCharging}
              style={styles.nativeView}
            />
          ) : (
            <View style={styles.iosBatteryContainer}>
              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progressFill,
                    {width: `${percentage}%`},
                  ]}
                />
              </View>
            </View>
          )}

          <Text style={styles.percentage}>
            Battery Level: {percentage}%
          </Text>
        </>
      ) : (
        <Text style={styles.empty}>
          Press "Get Battery Level" to retrieve battery information.
        </Text>
      )}

      {isCharging !== null && (
        <Text
          style={[
            styles.status,
            !isCharging && styles.notCharging,
          ]}>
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
  iosBatteryContainer: {
    height: 80,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  progressBackground: {
    height: 18,
    backgroundColor: '#E2E8F0',
    borderRadius: 9,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 9,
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
  notCharging: {
    color: '#64748B',
  },
  empty: {
    color: '#94A3B8',
    fontSize: 14,
  },
});

export default BatteryCard;
