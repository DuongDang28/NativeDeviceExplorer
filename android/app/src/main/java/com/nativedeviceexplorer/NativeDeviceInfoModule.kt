
package com.nativedeviceexplorer

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext

class NativeDeviceInfoModule(
    reactContext: ReactApplicationContext
) : NativeDeviceExplorerDeviceInfoSpec(reactContext) {

    companion object {
        const val NAME = "NativeDeviceExplorerDeviceInfo"
    }

    override fun getName(): String {
        return NAME
    }

    // 1. Get device information
    override fun getDeviceInfo(promise: Promise) {
        try {
            val deviceInfo = Arguments.createMap()

            deviceInfo.putString("platform", "android")
            deviceInfo.putString("model", Build.MODEL)
            deviceInfo.putString(
                "osVersion",
                Build.VERSION.RELEASE
            )
            deviceInfo.putString(
                "manufacturer",
                Build.MANUFACTURER
            )
            deviceInfo.putString(
                "deviceName",
                Build.DEVICE
            )

            promise.resolve(deviceInfo)

        } catch (e: Exception) {
            promise.reject(
                "DEVICE_INFO_UNAVAILABLE",
                "Unable to get device information",
                e
            )
        }
    }

    // 2. Get battery level
    override fun getBatteryLevel(promise: Promise) {
        try {
            val batteryManager =
                reactApplicationContext.getSystemService(
                    Context.BATTERY_SERVICE
                ) as? BatteryManager

            if (batteryManager == null) {
                promise.reject(
                    "BATTERY_UNAVAILABLE",
                    "Battery service is unavailable"
                )
                return
            }

            val batteryPercent =
                batteryManager.getIntProperty(
                    BatteryManager.BATTERY_PROPERTY_CAPACITY
                )

            if (batteryPercent !in 0..100) {
                promise.reject(
                    "BATTERY_UNAVAILABLE",
                    "Cannot determine battery level"
                )
                return
            }

            promise.resolve(batteryPercent / 100.0)

        } catch (e: Exception) {
            promise.reject(
                "NATIVE_ERROR",
                "Error while getting battery level",
                e
            )
        }
    }

    // 3. Check charging status
    override fun isCharging(promise: Promise) {
        try {
            val batteryIntent =
                reactApplicationContext.registerReceiver(
                    null,
                    IntentFilter(Intent.ACTION_BATTERY_CHANGED)
                )

            if (batteryIntent == null) {
                promise.reject(
                    "BATTERY_UNAVAILABLE",
                    "Cannot read battery status"
                )
                return
            }

            val status = batteryIntent.getIntExtra(
                BatteryManager.EXTRA_STATUS,
                -1
            )

            val charging =
                status == BatteryManager.BATTERY_STATUS_CHARGING ||
                status == BatteryManager.BATTERY_STATUS_FULL

            promise.resolve(charging)

        } catch (e: Exception) {
            promise.reject(
                "NATIVE_ERROR",
                "Error while checking charging status",
                e
            )
        }
    }
}
