// Copyright 2018-2021 evolution.land authors & contributors
// SPDX-License-Identifier: Apache-2.0

import { matchPath } from 'react-router-dom';
import routes from './config/routers';
import { routes as hostingRoutes } from '../vercel.json';

const pageFor = (url: string) => routes.find((route) => matchPath(url, route))?.component;
const servesApp = (url: string) => hostingRoutes.some(({ src, dest }) => dest === '/index.html' && new RegExp(src).test(url));

describe.each(['2', '3'])('retired continent %s', (landId) => {
  test.each(['', '/', '/market/land', '/my/token', '/land/0x123/edit', '/farm/active'])(`blocks direct and in-app access to /land/${landId}%s`, (suffix) => {
    const url = `/land/${landId}${suffix}`;
    expect(pageFor(url)).toBe('NotFound/index.tsx');
    expect(servesApp(url)).toBe(false);
  });
});

test.each(['1', '4', '5'])('serves continent %s and its deep links', (landId) => {
  [`/land/${landId}`, `/land/${landId}/market/land`].forEach((url) => {
    expect(pageFor(url)).toBe('ContinentLayout/index.tsx');
    expect(servesApp(url)).toBe(true);
  });
});
