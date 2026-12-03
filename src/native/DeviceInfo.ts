import {TurboModuleRegistry, type TurboModule} from 'react-native';

export interface DeviceInfo {
  platform: string;
  model: string;
  osVersion: string;
  manufacturer: string;
  deviceName: string;
}

export interface Spec extends TurboModule {
  getDeviceInfo(): Promise<DeviceInfo>;
  getBatteryLevel(): Promise<number>;
  isCharging(): Promise<boolean>;
}

const DeviceInfoModule =
TurboModuleRegistry.getEnforcing<Spec>(
  'NativeDeviceExplorerDeviceInfo'
);
export default DeviceInfoModule;