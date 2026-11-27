import { useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

function isWifiConnected(state: NetInfoState) {
  return state.type === 'wifi' && state.isConnected === true;
}

/**
 * Shows an alert whenever Wi-Fi connectivity changes
 * (turned on → "Connected…", turned off → "Not Connected…").
 * Skips the initial snapshot so opening the app does not spam a popup.
 */
export function useWifiPopup() {
  const previousWifi = useRef<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const onWifi = isWifiConnected(state);

      if (previousWifi.current === null) {
        previousWifi.current = onWifi;
        return;
      }

      if (onWifi === previousWifi.current) {
        return;
      }

      previousWifi.current = onWifi;
      Alert.alert(
        onWifi ? 'Connected to Wi-Fi Network' : 'Not Connected to Wi-Fi Network',
      );
    });

    return unsubscribe;
  }, []);
}
