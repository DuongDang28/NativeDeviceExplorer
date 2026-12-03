import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  getDeviceInfo(): Promise<Object>;
  getBatteryLevel(): Promise<number>;
  isCharging(): Promise<boolean>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  "NativeDeviceExplorerDeviceInfo"
);