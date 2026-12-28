import { useTheme } from '@ttoss/ui';
import * as React from 'react';

/** Theme UI's own breakpoints, used when the theme defines none. */
const DEFAULT_BREAKPOINTS = ['40em', '52em', '64em'];

/** The theme breakpoint a screen reaches to be a desktop. */
const DESKTOP_BREAKPOINT_INDEX = 1;

const subscribeToScreenSize = (onChange: () => void) => {
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('resize', onChange);
  };
};

/** There is no screen on the server: it renders the phone layout. */
const getServerSnapshot = () => {
  return false;
};

/**
 * Whether the screen reaches the theme's second breakpoint. The first render
 * in a browser already has the right answer: starting as `false` and correcting
 * in an effect painted the phone layout on a desktop, then moved the whole
 * screen when the sidebar opened.
 */
export const useIsDesktop = () => {
  const { theme } = useTheme();

  const breakpoints = (theme.breakpoints ?? DEFAULT_BREAKPOINTS) as string[];
  const breakpoint = breakpoints[DESKTOP_BREAKPOINT_INDEX];

  const getSnapshot = () => {
    const query = breakpoint.includes('@media')
      ? breakpoint.replace('@media ', '')
      : `screen and (min-width: ${breakpoint})`;

    return window.matchMedia(query).matches;
  };

  const isDesktop = React.useSyncExternalStore(
    subscribeToScreenSize,
    getSnapshot,
    getServerSnapshot
  );

  return { isDesktop };
};
