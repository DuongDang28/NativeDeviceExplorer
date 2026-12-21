import Foundation
import UIKit

@objcMembers
public class NativeDeviceInfo: NSObject {

    // MARK: - Device Information

    public func getDeviceInfo() -> NSDictionary {
        let device = UIDevice.current

        return [
            "platform": "iOS",
            "model": device.model,
            "osVersion": device.systemVersion,
            "manufacturer": "Apple",
            "deviceName": device.name
        ] as NSDictionary
    }

    // MARK: - Battery Level

    public func getBatteryLevel() -> NSNumber {
        let device = UIDevice.current

        device.isBatteryMonitoringEnabled = true

        let batteryLevel = device.batteryLevel

        // -1 means battery information is unavailable.
        if batteryLevel < 0 {
            return NSNumber(value: -1)
        }

        // Return battery percentage from 0 to 100.
        let percentage = Int((batteryLevel * 100).rounded())

        return NSNumber(value: percentage)
    }

    // MARK: - Charging Status

    public func isCharging() -> Bool {
        let device = UIDevice.current

        device.isBatteryMonitoringEnabled = true

        switch device.batteryState {
        case .charging, .full:
            return true

        case .unplugged, .unknown:
            return false

        @unknown default:
            return false
        }
    }
}
