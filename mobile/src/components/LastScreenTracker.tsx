import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  usePathname,
  useRootNavigationState,
  useRouter,
} from 'expo-router';
import { useEffect, useRef, useState } from 'react';

const LAST_SCREEN_KEY = 'gamecodex_last_screen_v1';

function isValidScreen(path: string): boolean {
  return (
    path === '/' ||
    /^\/characters\/\d+(\/(family|lore|abilities))?$/.test(path)
  );
}

function restoreScreen(
  router: ReturnType<typeof useRouter>,
  path: string
) {
  const match = path.match(
    /^\/characters\/(\d+)(?:\/(family|lore|abilities))?$/
  );

  if (!match) return;

  const id = match[1];
  const section = match[2];

  if (section === 'family') {
    router.replace({
      pathname: '/characters/[id]/family',
      params: { id },
    });
  } else if (section === 'lore') {
    router.replace({
      pathname: '/characters/[id]/lore',
      params: { id },
    });
  } else if (section === 'abilities') {
    router.replace({
      pathname: '/characters/[id]/abilities',
      params: { id },
    });
  } else {
    router.replace({
      pathname: '/characters/[id]',
      params: { id },
    });
  }
}

export function LastScreenTracker() {
  const router = useRouter();
  const pathname = usePathname();
  const navigationState = useRootNavigationState();

  const started = useRef(false);

  const [restoredPath, setRestoredPath] = useState<string | null>(
    null
  );
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
    if (!navigationState?.key || started.current) {
      return;
    }

    started.current = true;

    async function initialize() {
      try {
        const savedPath = await AsyncStorage.getItem(
          LAST_SCREEN_KEY
        );

        if (pathname !== '/') {
          setCanSave(true);
          return;
        }

        if (
          savedPath &&
          savedPath !== '/' &&
          isValidScreen(savedPath)
        ) {
          setRestoredPath(savedPath);
          restoreScreen(router, savedPath);
        } else {
          setCanSave(true);
        }
      } catch (error) {
        console.warn('Could not restore last screen:', error);
        setCanSave(true);
      }
    }

    void initialize();
  }, [navigationState?.key, pathname, router]);

  useEffect(() => {
    if (restoredPath && pathname === restoredPath) {
      setCanSave(true);
      setRestoredPath(null);

      console.log('SCREEN RESTORED:', pathname);
    }
  }, [pathname, restoredPath]);

  useEffect(() => {
    if (!canSave || !isValidScreen(pathname)) {
      return;
    }

    async function saveScreen() {
      try {
        await AsyncStorage.setItem(
          LAST_SCREEN_KEY,
          pathname
        );

        console.log('LAST SCREEN SAVED:', pathname);
      } catch (error) {
        console.warn('Could not save last screen:', error);
      }
    }

    void saveScreen();
  }, [pathname, canSave]);

  return null;
}
