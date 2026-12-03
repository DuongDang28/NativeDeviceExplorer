import React from 'react';

import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

interface Props {
  title: string;
  color: string;
  onPress: () => void;
  loading: boolean;
  disabled: boolean;
}

const ActionButton: React.FC<Props> = ({
  title,
  color,
  onPress,
  loading,
  disabled,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: color },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.text}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  text: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  disabled: {
    opacity: 0.6,
  },
});

export default ActionButton;