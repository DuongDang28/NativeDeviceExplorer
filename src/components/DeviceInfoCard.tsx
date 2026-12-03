import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface Props {
  data: {
    platform: string;
    model: string;
    osVersion: string;
    manufacturer: string;
    deviceName: string;
  } | null;
}

const DeviceInfoCard = ({data}: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Device Information</Text>

      {data ? (
        <>
          <InfoRow label="Platform" value={data.platform} />
          <InfoRow label="Model" value={data.model} />
          <InfoRow label="OS Version" value={data.osVersion} />
          <InfoRow label="Manufacturer" value={data.manufacturer} />
          <InfoRow label="Device Name" value={data.deviceName} />
        </>
      ) : (
        <Text style={styles.empty}>
          Press "Get Device Info" to load device information.
        </Text>
      )}
    </View>
  );
};

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow = ({label, value}: InfoRowProps) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || 'N/A'}</Text>
  </View>
);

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
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  label: {
    color: '#64748B',
    fontSize: 14,
  },
  value: {
    color: '#1E293B',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 12,
  },
  empty: {
    color: '#94A3B8',
    fontSize: 14,
  },
});

export default DeviceInfoCard;