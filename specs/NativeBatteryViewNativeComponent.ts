import type {HostComponent, ViewProps} from 'react-native';
import {
  codegenNativeComponent,
  codegenTypes,
} from 'react-native';

export interface NativeProps extends ViewProps {
  batteryLevel: codegenTypes.Double;
  isCharging: boolean;
}

export default codegenNativeComponent<NativeProps>(
  'NativeBatteryView',
) as HostComponent<NativeProps>;