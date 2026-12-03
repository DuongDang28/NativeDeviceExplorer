import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import NativeBatteryView from './NativeBatteryView';

interface Props {
  batteryLevel: number | null;
  isCharging: boolean | null;
}

const BatteryCard: React.FC<Props> = ({
  batteryLevel,
  isCharging,
}) => {
  if (batteryLevel === null) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>
          Battery Information
        </Text>

        <Text style={styles.description}>
          Press "Get Battery Level" to retrieve battery information.
        </Text>
      </View>
    );
  }

  const percentage = Math.round(batteryLevel * 100);

  const batteryColor =
    percentage <= 20 ? '#DC2626' : '#16A34A';

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Battery Information
      </Text>

      <View style={styles.header}>
        <Text
          style={[
            styles.percentage,
            { color: batteryColor },
          ]}
        >
          {percentage}%
        </Text>

        <Text style={styles.description}>
          {isCharging === null
            ? 'Charging status not checked'
            : isCharging
              ? 'Charging'
              : 'Not Charging'}
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${percentage}%`,
              backgroundColor: batteryColor,
            },
          ]}
        />
      </View>

      <Text style={styles.description}>
        Battery Level
      </Text>

      {/* Android Fabric Native Component */}
      <NativeBatteryView
        batteryLevel={batteryLevel}
        isCharging={isCharging ?? false}
        style={styles.nativeBattery}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  percentage: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  progressBackground: {
    height: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progress: {
    height: '100%',
    borderRadius: 10,
  },
  description: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 8,
  },
  nativeBattery: {
    width: '100%',
    height: 70,
    marginTop: 10,
  },
});

export default BatteryCard;