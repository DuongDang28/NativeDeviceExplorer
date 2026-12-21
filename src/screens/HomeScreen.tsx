import React, {useEffect, useState} from 'react';
import {Platform} from 'react-native';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';

import DeviceInfoModule, {
  type DeviceInfo,
} from '../native/DeviceInfo';

import DeviceInfoCard from '../components/DeviceInfoCard';
import BatteryCard from '../components/BatteryCard';

type LoadingAction =
  | 'device'
  | 'battery'
  | 'charging'
  | null;

const HomeScreen = () => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [isCharging, setIsCharging] = useState<boolean | null>(null);

  const [loading, setLoading] = useState<LoadingAction>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Chuyển lỗi native thành thông báo dễ đọc.
const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'object' && error !== null) {
    const nativeError = error as {
      code?: string;
      message?: string;
    };

    return [
      nativeError.code
        ? `Error Code: ${nativeError.code}`
        : 'Error Code: UNKNOWN',
      nativeError.message ?? 'Unknown native error',
    ].join('\n');
  }

  return 'Error Code: UNKNOWN\nAn unknown native error occurred.';
};

  // 1. Lấy thông tin thiết bị.
  const handleGetDeviceInfo = async () => {
    setLoading('device');
    setErrorMessage(null);

    try {
      const result = await DeviceInfoModule.getDeviceInfo();
      setDeviceInfo(result);
    } catch (error: unknown) {
      setErrorMessage(
        `Get Device Info failed: ${getErrorMessage(error)}`,
      );
    } finally {
      setLoading(null);
    }
  };

  // 2. Lấy mức pin.
  const handleGetBatteryLevel = async () => {
    setLoading('battery');
    setErrorMessage(null);

    try {
      const result = await DeviceInfoModule.getBatteryLevel();

      if (
        typeof result !== 'number' ||
        !Number.isFinite(result) ||
        result < 0 ||
        result > 1
      ) {
        throw new Error('Invalid battery level. Expected a value from 0 to 1.');
      }

      setBatteryLevel(result);
    } catch (error: unknown) {
      setErrorMessage(
        `Get Battery Level failed: ${getErrorMessage(error)}`,
      );
    } finally {
      setLoading(null);
    }
  };

  // 3. Kiểm tra trạng thái sạc.
  const handleCheckCharging = async () => {
    setLoading('charging');
    setErrorMessage(null);

    try {
      const result = await DeviceInfoModule.isCharging();

      if (typeof result !== 'boolean') {
        throw new Error('Invalid charging status.');
      }

      setIsCharging(result);
    } catch (error: unknown) {
      setErrorMessage(
        `Check Charging Status failed: ${getErrorMessage(error)}`,
      );
    } finally {
      setLoading(null);
    }
  };

useEffect(() => {
  if (Platform.OS !== 'ios') {
    return;
  }

  let cancelled = false;

  const wait = (ms: number) =>
    new Promise<void>(resolve => setTimeout(resolve, ms));

  const runDemo = async () => {
    setDeviceInfo(null);
    setBatteryLevel(null);
    setIsCharging(null);
    setErrorMessage(null);

    // Chờ màn hình hiển thị.
    await wait(2500);
    if (cancelled) return;

// 1. Get Device Info
setLoading('device');

try {
  const device = await DeviceInfoModule.getDeviceInfo();

  console.log('iOS Device Info result:', device);

  if (cancelled) return;

  if (!device || typeof device !== 'object') {
    throw new Error('Native Module returned invalid device information.');
  }

  setDeviceInfo({
    platform: device.platform,
    model: device.model,
    osVersion: device.osVersion,
    manufacturer: device.manufacturer,
    deviceName: device.deviceName,
  });
} catch (error: unknown) {
  console.log('Get Device Info error:', error);

  if (cancelled) return;

  setErrorMessage(
    `Get Device Info failed: ${getErrorMessage(error)}`,
  );
} finally {
  if (!cancelled) {
    setLoading(null);
  }
}

    await wait(5000);
    if (cancelled) return;

    // 2. Get Battery Level
    setDeviceInfo(null);
    setLoading('battery');
    setErrorMessage(null);

    try {
      const level = await DeviceInfoModule.getBatteryLevel();

      if (cancelled) return;

      if (
        typeof level !== 'number' ||
        !Number.isFinite(level) ||
        level < 0 ||
        level > 1
      ) {
        throw new Error(
          `Invalid battery level: ${level}. Expected 0 to 1.`,
        );
      }

      setBatteryLevel(level);
    } catch (error: unknown) {
      if (!cancelled) {
        setErrorMessage(
          `Get Battery Level failed: ${getErrorMessage(error)}`,
        );
      }
    } finally {
      if (!cancelled) setLoading(null);
    }

    await wait(5000);
    if (cancelled) return;

    // 3. Check Charging Status
    setBatteryLevel(null);
    setLoading('charging');
    setErrorMessage(null);

    try {
      const charging = await DeviceInfoModule.isCharging();

      if (cancelled) return;

      setIsCharging(charging);
    } catch (error: unknown) {
      if (!cancelled) {
        setErrorMessage(
          `Check Charging Status failed: ${getErrorMessage(error)}`,
        );
      }
    } finally {
      if (!cancelled) setLoading(null);
    }

    await wait(5000);
  };

  runDemo();

  return () => {
    cancelled = true;
  };
}, []);

  const isLoading = loading !== null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>Native Device Explorer</Text>

      <Text style={styles.description}>
        Explore device information and battery status through custom native code.
      </Text>

      {/* Các nút gọi Native Module */}
      <View style={styles.buttonContainer}>
        <ActionButton
          title="Get Device Info"
          onPress={handleGetDeviceInfo}
          loading={loading === 'device'}
          disabled={isLoading}
        />

        <ActionButton
          title="Get Battery Level"
          onPress={handleGetBatteryLevel}
          loading={loading === 'battery'}
          disabled={isLoading}
        />

        <ActionButton
          title="Check Charging Status"
          onPress={handleCheckCharging}
          loading={loading === 'charging'}
          disabled={isLoading}
        />
      </View>

      {/* Loading */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#2563EB" />
          <Text style={styles.loadingText}>
            Calling native code...
          </Text>
        </View>
      )}

      {/* Thông báo lỗi */}
      {errorMessage !== null && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Native Error</Text>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}

      {/* Thông tin thiết bị */}
      <DeviceInfoCard data={deviceInfo} />

      {/* Thông tin pin và Native Component */}
      <BatteryCard
        batteryLevel={batteryLevel}
        isCharging={isCharging}
      />

      <Text style={styles.footer}>
        React Native 0.88.1 • Native TurboModule • Fabric Component
      </Text>
    </ScrollView>
  );
};

interface ActionButtonProps {
  title: string;
  onPress: () => void;
  loading: boolean;
  disabled: boolean;
}

const ActionButton = ({
  title,
  onPress,
  loading,
  disabled,
}: ActionButtonProps) => (
  <TouchableOpacity
    style={[
      styles.button,
      disabled && styles.buttonDisabled,
    ]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.8}
  >
    {loading ? (
      <ActivityIndicator color="#FFFFFF" />
    ) : (
      <Text style={styles.buttonText}>{title}</Text>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 20,
    paddingTop: 35,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1D3557',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  loadingText: {
    color: '#2563EB',
    marginLeft: 10,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  errorTitle: {
    color: '#B91C1C',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  errorText: {
    color: '#991B1B',
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 12,
    marginBottom: 20,
  },
});

export default HomeScreen;