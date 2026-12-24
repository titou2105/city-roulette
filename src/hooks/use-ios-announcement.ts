import { useEffect } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/**
 * Fait lire un message par VoiceOver quand il change.
 * Android et le web le font seuls grâce à « aria-live », qu'iOS ne connaît pas.
 */
export function useIosAnnouncement(message: string | undefined) {
  useEffect(() => {
    if (Platform.OS === 'ios' && message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);
}
