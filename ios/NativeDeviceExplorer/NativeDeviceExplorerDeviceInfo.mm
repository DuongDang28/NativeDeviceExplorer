#import <Foundation/Foundation.h>

#import <React/RCTBridgeModule.h>
#import <ReactCommon/RCTTurboModule.h>
#import <React_RCTAppDelegate/RCTAppDelegate.h>

#import <NativeDeviceExplorerSpec/NativeDeviceExplorerSpec.h>
#import "NativeDeviceExplorer-Swift.h"

#include <memory>

@interface NativeDeviceExplorerDeviceInfo : NSObject <NativeDeviceExplorerDeviceInfoSpec>
@end

@implementation NativeDeviceExplorerDeviceInfo {
    NativeDeviceInfo *_deviceInfo;
}

RCT_EXPORT_MODULE(NativeDeviceExplorerDeviceInfo)

- (instancetype)init {
    self = [super init];
    if (self) {
        _deviceInfo = [[NativeDeviceInfo alloc] init];
    }
    return self;
}

- (void)getDeviceInfo:(RCTPromiseResolveBlock)resolve
               reject:(RCTPromiseRejectBlock)reject {
    NSDictionary *info = [_deviceInfo getDeviceInfo];
    resolve(info);
}

- (void)getBatteryLevel:(RCTPromiseResolveBlock)resolve
                 reject:(RCTPromiseRejectBlock)reject {
    NSNumber *level = [_deviceInfo getBatteryLevel];
    resolve(level);
}

- (void)isCharging:(RCTPromiseResolveBlock)resolve
            reject:(RCTPromiseRejectBlock)reject {
    BOOL charging = [_deviceInfo isCharging];
    resolve(@(charging));
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeDeviceExplorerDeviceInfoSpecJSI>(params);
}

@end
