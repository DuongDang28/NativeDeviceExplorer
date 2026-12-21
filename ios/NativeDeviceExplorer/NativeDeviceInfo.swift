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

    // -1 nghĩa là không lấy được mức pin.
    if batteryLevel < 0 {
        return NSNumber(value: -1)
    }

    // Trả về giá trị từ 0 đến 1.
    return NSNumber(value: Double(batteryLevel))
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
