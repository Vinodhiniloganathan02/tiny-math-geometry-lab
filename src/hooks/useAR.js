import { useCallback, useEffect, useState } from 'react';

export default function useAR() {
  const [support, setSupport] = useState({
    checking: true,
    supported: false,
    hasXR: false,
    secureContext: typeof window !== 'undefined' ? window.isSecureContext : false,
    reason: 'Checking WebXR AR capabilities...'
  });

  const [cameraState, setCameraState] = useState({
    status: 'idle', // 'idle' | 'requesting' | 'granted' | 'denied' | 'unavailable'
    error: null
  });

  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
      const secure = window.isSecureContext;
      const hasXR = 'xr' in navigator && Boolean(navigator.xr);

      if (!secure) {
        if (!cancelled) {
          setSupport({
            checking: false,
            supported: false,
            hasXR,
            secureContext: false,
            reason: 'WebXR and Camera APIs require a secure HTTPS or localhost origin.'
          });
        }
        return;
      }

      if (!hasXR) {
        if (!cancelled) {
          setSupport({
            checking: false,
            supported: false,
            hasXR: false,
            secureContext: true,
            reason: 'This browser does not expose the WebXR Device API (navigator.xr).'
          });
        }
        return;
      }

      try {
        const ok = await navigator.xr.isSessionSupported('immersive-ar');
        if (!cancelled) {
          setSupport({
            checking: false,
            supported: ok,
            hasXR: true,
            secureContext: true,
            reason: ok
              ? 'WebXR immersive-ar with Hit Testing is supported on this device.'
              : 'WebXR API is present, but immersive-ar is not supported on this device/browser.'
          });
        }
      } catch (err) {
        if (!cancelled) {
          setSupport({
            checking: false,
            supported: false,
            hasXR: true,
            secureContext: true,
            reason: err?.message || 'Unable to verify immersive-ar session support.'
          });
        }
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, []);

  const requestCameraPermission = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState({
        status: 'unavailable',
        error: 'Camera API (navigator.mediaDevices.getUserMedia) is unavailable in this browser.'
      });
      return null;
    }

    setCameraState({ status: 'requesting', error: null });
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      setCameraState({ status: 'granted', error: null });
      return stream;
    } catch (err) {
      const msg =
        err?.name === 'NotAllowedError'
          ? 'Camera permission was denied. Please allow camera access in browser settings.'
          : err?.message || 'Unable to access device camera.';
      setCameraState({ status: 'denied', error: msg });
      return null;
    }
  }, []);

  return { support, cameraState, requestCameraPermission };
}
