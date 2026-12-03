
package com.nativedeviceexplorer

import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.ViewManagerDelegate
import com.facebook.react.uimanager.annotations.ReactProp
import com.facebook.react.viewmanagers.NativeBatteryViewManagerInterface
import com.facebook.react.viewmanagers.NativeBatteryViewManagerDelegate

@ReactModule(name = NativeBatteryViewManager.NAME)
class NativeBatteryViewManager :
    SimpleViewManager<NativeBatteryView>(),
    NativeBatteryViewManagerInterface<NativeBatteryView> {

    private val delegate =
        NativeBatteryViewManagerDelegate<
            NativeBatteryView,
            NativeBatteryViewManager
        >(this)

    override fun getDelegate(): ViewManagerDelegate<NativeBatteryView> {
        return delegate
    }

    override fun getName(): String {
        return NAME
    }

    override fun createViewInstance(
        context: ThemedReactContext
    ): NativeBatteryView {
        return NativeBatteryView(context)
    }

    @ReactProp(name = "batteryLevel")
    override fun setBatteryLevel(
        view: NativeBatteryView,
        batteryLevel: Double
    ) {
        view.batteryLevel = batteryLevel.toFloat()
    }

    @ReactProp(name = "isCharging")
    override fun setIsCharging(
        view: NativeBatteryView,
        isCharging: Boolean
    ) {
        view.isCharging = isCharging
    }

    companion object {
        const val NAME = "NativeBatteryView"
    }
}
