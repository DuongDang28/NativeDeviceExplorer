
package com.nativedeviceexplorer

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.uimanager.ViewManager

class NativeDeviceInfoPackage : BaseReactPackage() {

override fun getModule(
    name: String,
    reactContext: ReactApplicationContext
): NativeModule? {
    return if (name == NativeDeviceInfoModule.NAME) {
        NativeDeviceInfoModule(reactContext)
    } else {
        null
    }
}

    override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
        return ReactModuleInfoProvider {
            mapOf(
                NativeDeviceInfoModule.NAME to ReactModuleInfo(
    NativeDeviceInfoModule.NAME,
    NativeDeviceInfoModule::class.java.name,
    false,
    false,
    false,
    true
)
            )
        }
    }
    override fun createViewManagers(
    reactContext: ReactApplicationContext
): List<ViewManager<*, *>> {
    return listOf(
        NativeBatteryViewManager()
    )
}
}