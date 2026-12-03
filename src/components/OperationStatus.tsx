import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { OperationStatus as StatusType } from '../data/mockData';

interface Props {
  status: StatusType;
}

const OperationStatus: React.FC<Props> = ({ status }) => {
  const isError = Boolean(status.error);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Operation Status
      </Text>

      <Text style={styles.operation}>
        Last Operation: {status.lastOperation}
      </Text>

      <Text
        style={[
          styles.message,
          {
            color: status.loading
              ? '#2563EB'
              : isError
              ? '#DC2626'
              : '#15803D',
          },
        ]}
      >
        {status.loading
          ? 'Processing request...'
          : status.message}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.errorTitle}>
        Error Log
      </Text>

      <Text style={styles.errorMessage}>
        {status.error || 'No errors detected.'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginTop: 4,
    elevation: 3,
  },

  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
  },

  operation: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 8,
  },

  message: {
    fontSize: 14,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 14,
  },

  errorTitle: {
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },

  errorMessage: {
    fontSize: 13,
    color: '#64748B',
  },
});

export default OperationStatus;