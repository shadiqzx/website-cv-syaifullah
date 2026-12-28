"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GyroStatus =
  | "checking"
  | "needs-permission"
  | "active"
  | "paused"
  | "denied"
  | "unsupported";

export interface GyroVector {
  x: number;
  y: number;
  active: boolean;
}

export interface MobileGyroState {
  status: GyroStatus;
  isMobile: boolean;
  vectorRef: React.RefObject<GyroVector>;
  requestPermissionAndStart: () => Promise<void>;
  toggleGyro: () => void;
  calibrate: () => void;
}

interface DeviceOrientationWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function normalizeAngleDelta(current: number, base: number): number {
  let delta = current - base;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return delta;
}

function getScreenOrientationAngle(): number {
  if (typeof window === "undefined") return 0;
  if (typeof window.screen?.orientation?.angle === "number") {
    return window.screen.orientation.angle;
  }
  const legacyWindow = window as unknown as { orientation?: number };
  return typeof legacyWindow.orientation === "number"
    ? legacyWindow.orientation
    : 0;
}

function detectMobileGyroEligibility(): {
  isMobile: boolean;
  needsPermission: boolean;
} {
  if (typeof window === "undefined") {
    return { isMobile: false, needsPermission: false };
  }
  if (typeof window.DeviceOrientationEvent === "undefined") {
    return { isMobile: false, needsPermission: false };
  }

  const hasTouch =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isMobileViewport = window.innerWidth < 1024;
  const isMobile =
    isCoarsePointer ||
    (hasTouch && isMobileViewport) ||
    window.innerWidth < 768;

  if (!isMobile) {
    return { isMobile: false, needsPermission: false };
  }

  const ctor =
    window.DeviceOrientationEvent as unknown as DeviceOrientationWithPermission;
  const needsPermission = typeof ctor?.requestPermission === "function";

  return { isMobile: true, needsPermission };
}

/**
 * Mobile-only gyroscope hook (Android auto-detect + iOS 13+ permission prompt).
 * Writes normalized 2D tilt into a shared ref at sensor rate with zero React re-renders.
 */
export function useMobileGyro(enabled: boolean): MobileGyroState {
  const [status, setStatus] = useState<GyroStatus>("checking");
  const [isMobile, setIsMobile] = useState(false);

  const vectorRef = useRef<GyroVector>({ x: 0, y: 0, active: false });
  const baselineRef = useRef<{ beta: number; gamma: number } | null>(null);
  const latestRawRef = useRef<{ beta: number; gamma: number } | null>(null);
  const hasHardwareDataRef = useRef(false);
  const pausedByUserRef = useRef(false);
  const permissionGrantedRef = useRef(false);
  const statusRef = useRef<GyroStatus>("checking");
  const attachListenerRef = useRef<(() => void) | null>(null);

  const updateStatus = useCallback((next: GyroStatus) => {
    if (statusRef.current !== next) {
      statusRef.current = next;
      setStatus(next);
    }
  }, []);

  const calibrate = useCallback(() => {
    if (latestRawRef.current) {
      baselineRef.current = { ...latestRawRef.current };
    } else {
      baselineRef.current = null;
    }
    vectorRef.current.x = 0;
    vectorRef.current.y = 0;
  }, []);

  const toggleGyro = useCallback(() => {
    if (!hasHardwareDataRef.current && statusRef.current === "needs-permission") {
      return;
    }
    if (statusRef.current === "active") {
      pausedByUserRef.current = true;
      vectorRef.current.x = 0;
      vectorRef.current.y = 0;
      vectorRef.current.active = false;
      updateStatus("paused");
    } else if (statusRef.current === "paused") {
      pausedByUserRef.current = false;
      if (latestRawRef.current) {
        baselineRef.current = { ...latestRawRef.current };
      }
      vectorRef.current.active = true;
      updateStatus("active");
    }
  }, [updateStatus]);

  useEffect(() => {
    const vec = vectorRef.current;
    if (!enabled) {
      vec.x = 0;
      vec.y = 0;
      vec.active = false;
      return;
    }

    let listenerAttached = false;
    let disposed = false;
    let fallbackTimer = 0;
    baselineRef.current = null;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (disposed) return;
      if (
        typeof event.beta !== "number" ||
        typeof event.gamma !== "number" ||
        !Number.isFinite(event.beta) ||
        !Number.isFinite(event.gamma)
      ) {
        return;
      }

      hasHardwareDataRef.current = true;
      latestRawRef.current = { beta: event.beta, gamma: event.gamma };

      if (!baselineRef.current) {
        baselineRef.current = { beta: event.beta, gamma: event.gamma };
      }

      if (pausedByUserRef.current) {
        vec.x = 0;
        vec.y = 0;
        vec.active = false;
        updateStatus("paused");
        return;
      }

      const base = baselineRef.current;
      const dBeta = normalizeAngleDelta(event.beta, base.beta);
      const dGamma = normalizeAngleDelta(event.gamma, base.gamma);
      const angle = getScreenOrientationAngle();

      let rx = dGamma;
      let ry = dBeta;
      if (angle === 90) {
        rx = dBeta;
        ry = -dGamma;
      } else if (angle === -90 || angle === 270) {
        rx = -dBeta;
        ry = dGamma;
      } else if (angle === 180) {
        rx = -dGamma;
        ry = -dBeta;
      }

      // 22 degrees of comfortable wrist tilt maps to full [-1, 1] range
      vec.x = clamp(rx / 22, -1, 1);
      vec.y = clamp(ry / 22, -1, 1);
      vec.active = true;

      if (statusRef.current !== "active") {
        updateStatus("active");
      }
    };

    const scheduleFallbackTimeout = () => {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = window.setTimeout(() => {
        if (!disposed && !hasHardwareDataRef.current) {
          vec.active = false;
          updateStatus("unsupported");
        }
      }, 1600);
    };

    const attachOrientationListener = () => {
      if (disposed) return;
      if (!listenerAttached) {
        listenerAttached = true;
        window.addEventListener("deviceorientation", handleOrientation, {
          passive: true,
        });
      }
      scheduleFallbackTimeout();
    };

    attachListenerRef.current = attachOrientationListener;

    const initTimer = window.setTimeout(() => {
      if (disposed) return;
      const { isMobile: mobile, needsPermission } =
        detectMobileGyroEligibility();
      setIsMobile(mobile);

      if (!mobile) {
        updateStatus("unsupported");
        return;
      }

      updateStatus(pausedByUserRef.current ? "paused" : "checking");

      if (needsPermission && !permissionGrantedRef.current) {
        const ctor =
          window.DeviceOrientationEvent as unknown as DeviceOrientationWithPermission;
        // Always attach passive listener + try silent requestPermission():
        // - Chrome (M132+) exposes requestPermission and resolves "granted" without a gesture
        //   (Android phones with gyro then emit events automatically; non-gyro devices time out to "unsupported").
        // - iOS Safari (13+) rejects requestPermission outside a user gesture -> falls back to "needs-permission" button.
        attachOrientationListener();
        try {
          const maybePromise = ctor?.requestPermission?.();
          if (maybePromise && typeof maybePromise.then === "function") {
            maybePromise
              .then((res) => {
                if (disposed) return;
                if (res === "granted") {
                  permissionGrantedRef.current = true;
                } else {
                  window.clearTimeout(fallbackTimer);
                  updateStatus("needs-permission");
                }
              })
              .catch(() => {
                if (disposed) return;
                window.clearTimeout(fallbackTimer);
                updateStatus("needs-permission");
              });
          }
        } catch {
          if (!disposed) {
            window.clearTimeout(fallbackTimer);
            updateStatus("needs-permission");
          }
        }
        return;
      }

      attachOrientationListener();
    }, 0);

    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      window.clearTimeout(fallbackTimer);
      if (listenerAttached) {
        window.removeEventListener("deviceorientation", handleOrientation);
      }
      attachListenerRef.current = null;
      vec.x = 0;
      vec.y = 0;
      vec.active = false;
    };
  }, [enabled, updateStatus]);

  const requestPermissionAndStart = useCallback(async () => {
    if (typeof window === "undefined") return;
    const ctor =
      window.DeviceOrientationEvent as unknown as DeviceOrientationWithPermission;

    if (typeof ctor?.requestPermission === "function") {
      try {
        const result = await ctor.requestPermission();
        if (result !== "granted") {
          updateStatus("denied");
          return;
        }
        permissionGrantedRef.current = true;
      } catch {
        updateStatus("denied");
        return;
      }
    }

    pausedByUserRef.current = false;
    baselineRef.current = null;
    updateStatus("checking");
    attachListenerRef.current?.();
  }, [updateStatus]);

  return {
    status,
    isMobile,
    vectorRef,
    requestPermissionAndStart,
    toggleGyro,
    calibrate,
  };
}
