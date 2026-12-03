import {
  mockDeviceInfo,
  mockBatteryInfo,
  DeviceInfo,
} from '../data/mockData';

// Simulate network/native processing delay
const delay = (ms: number = 600): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

class NativeDeviceService {

  // Get device information
  static async getDeviceInfo(): Promise<DeviceInfo> {
    await delay();

    return { ...mockDeviceInfo };
  }

  // Get battery level
  static async getBatteryLevel(): Promise<number> {
    await delay();

    return mockBatteryInfo.level;
  }

  // Check charging status
  static async isCharging(): Promise<boolean> {
    await delay();

    return mockBatteryInfo.isCharging;
  }
}

export default NativeDeviceService;