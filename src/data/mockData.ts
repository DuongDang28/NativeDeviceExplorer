export interface DeviceInfo {
  manufacturer: string;
  model: string;
  brand: string;
  deviceId: string;
  osName: string;
  osVersion: string;
  apiLevel: number;
}

export interface BatteryInfo {
  level: number;
  isCharging: boolean;
}

export interface OperationStatus {
  loading: boolean;
  message: string;
  error: string | null;
  lastOperation: string;
}

// Mock device information
export const mockDeviceInfo: DeviceInfo = {
  manufacturer: 'Google',
  model: 'Pixel 8',
  brand: 'Google',
  deviceId: 'Demo-001',
  osName: 'Android',
  osVersion: '15',
  apiLevel: 35,
};

// Mock battery information
export const mockBatteryInfo: BatteryInfo = {
  level: 85,
  isCharging: true,
};

// Initial operation status
export const mockStatus: OperationStatus = {
  loading: false,
  message: 'Mock data loaded successfully',
  error: null,
  lastOperation: 'Initial Mock Data',
};