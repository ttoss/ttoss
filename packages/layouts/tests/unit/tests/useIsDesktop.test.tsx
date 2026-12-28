import { act, render, screen } from '@ttoss/test-utils/react';
import { ThemeProvider } from '@ttoss/ui';
import type * as React from 'react';
import { renderToString } from 'react-dom/server';

import { useIsDesktop } from '../../../src';

let width = 0;

const setWidth = (nextWidth: number) => {
  width = nextWidth;
  window.dispatchEvent(new Event('resize'));
};

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  window.matchMedia = ((query: string) => {
    const minWidth = Number(/min-width: (\d+)px/.exec(query)?.[1]);
    return { matches: width >= minWidth };
  }) as typeof window.matchMedia;
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

const renders: boolean[] = [];

const Probe = () => {
  const { isDesktop } = useIsDesktop();
  renders.push(isDesktop);
  return <span>{isDesktop ? 'desktop' : 'phone'}</span>;
};

const withTheme = (
  children: React.ReactNode,
  breakpoints = ['480px', '768px', '1024px']
) => {
  return <ThemeProvider theme={{ breakpoints }}>{children}</ThemeProvider>;
};

test('the first render already knows the screen is a desktop', () => {
  width = 1440;
  renders.length = 0;

  render(withTheme(<Probe />));

  expect(renders).not.toContain(false);
  expect(screen.getByText('desktop')).toBeInTheDocument();
});

test('follows the screen across the second breakpoint', () => {
  width = 767;
  render(withTheme(<Probe />));
  expect(screen.getByText('phone')).toBeInTheDocument();

  act(() => {
    setWidth(768);
  });
  expect(screen.getByText('desktop')).toBeInTheDocument();

  act(() => {
    setWidth(400);
  });
  expect(screen.getByText('phone')).toBeInTheDocument();
});

test('accepts breakpoints written as media queries', () => {
  width = 800;
  render(
    withTheme(<Probe />, [
      '@media (min-width: 480px)',
      '@media (min-width: 768px)',
    ])
  );

  expect(screen.getByText('desktop')).toBeInTheDocument();
});

test('renders the phone layout on the server', () => {
  width = 1440;

  expect(renderToString(withTheme(<Probe />))).toContain('phone');
});
