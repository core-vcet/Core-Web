"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";

export function useQueryState<T extends Record<string, string>>(
  defaults: T,
): [T, (next: Partial<T>) => void] {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serializedParams = searchParams.toString();
  const defaultsRef = React.useRef(defaults);
  defaultsRef.current = defaults;
  const delayedValue = React.useRef<string | null>(null);
  const timeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const readParams = React.useCallback(
    (serialized: string): T => {
      const params = new URLSearchParams(serialized);
      const currentDefaults = defaultsRef.current;
      const state: Record<string, string> = { ...currentDefaults };
      Object.keys(currentDefaults).forEach((key) => {
        const value = params.get(key);
        if (value !== null) state[key] = value;
      });
      return state as T;
    },
    [],
  );

  const [state, setState] = React.useState<T>(() =>
    readParams(serializedParams),
  );

  React.useEffect(() => {
    const fromUrl = readParams(serializedParams);
    if (delayedValue.current !== null && "q" in fromUrl) {
      (fromUrl as Record<string, string>).q = delayedValue.current;
    }
    setState(fromUrl);
  }, [readParams, serializedParams]);

  React.useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );

  const update = React.useCallback(
    (next: Partial<T>) => {
      setState((current) => ({ ...current, ...next }));

      const params = new URLSearchParams(searchParams.toString());
      let hasImmediateChanges = false;
      Object.entries(next).forEach(([key, value]) => {
        if (key === "q") {
          delayedValue.current = String(value ?? "");
          if (timeout.current) clearTimeout(timeout.current);
          timeout.current = setTimeout(() => {
            const latestParams = new URLSearchParams(
              window.location.search,
            );
            const delayed = delayedValue.current;
            if (delayed) latestParams.set("q", delayed);
            else latestParams.delete("q");
            delayedValue.current = null;
            const query = latestParams.toString();
            router.replace(query ? `${pathname}?${query}` : pathname, {
              scroll: false,
            });
          }, 300);
          return;
        }

        hasImmediateChanges = true;
        if (value) params.set(key, String(value));
        else params.delete(key);
      });

      if (hasImmediateChanges) {
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, {
          scroll: false,
        });
      }
    },
    [pathname, router, searchParams],
  );

  return [state, update];
}
