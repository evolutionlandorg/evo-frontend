// Copyright 2018-2021 evolution.land authors & contributors
// SPDX-License-Identifier: Apache-2.0

import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { TileMap } from '@evolutionland/lands-tile-map';
import { MemoryRouter, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { dark } from 'ui/theme';
import { $get } from 'utils/agent';
import Map from 'pages/Map';

jest.mock('@evolutionland/lands-tile-map', () => ({ TileMap: jest.fn() }));
jest.mock('components', () => ({ Flex: 'div' }));
jest.mock('config/farm', () => ({ FarmStakerTokens: { 3: {}, 4: {}, 5: {} } }));
jest.mock('config', () => ({ env: jest.requireActual('config/env').default }));
jest.mock('hooks/useActiveWeb3React', () => () => ({}));
jest.mock('pages/Land/mapDetail', () => () => null);
jest.mock('utils/agent', () => ({ $get: jest.fn() }));
jest.mock('pages/Map/component', () => ({ Legend: () => null, Rank: () => null }));

test('loads and labels only the open continents on the world map', async () => {
  const tileMap = TileMap as unknown as jest.Mock;
  tileMap.mockReturnValue(null);
  ($get as jest.Mock).mockResolvedValue({ data: [] });
  render(
    <ThemeProvider theme={dark}>
      <MemoryRouter initialEntries={['/land/1/map']}>
        <Route path='/land/:landId/map'>
          <Map />
        </Route>
      </MemoryRouter>
    </ThemeProvider>
  );

  await waitFor(() =>
    expect(($get as jest.Mock).mock.calls).toEqual([
      ['/api/lands?district=1', { 'EVO-NETWORK': 'Eth' }],
      ['/api/lands?district=4', { 'EVO-NETWORK': 'Heco' }],
      ['/api/lands?district=5', { 'EVO-NETWORK': 'Polygon' }]
    ])
  );

  const context = { fillText: jest.fn() };
  const { renderOverlayerCallback } = tileMap.mock.calls[0][0];
  renderOverlayerCallback(context, 100, 100, 14, null, null, null, { x: 0, y: 0 });
  expect(context.fillText.mock.calls.map(([name]) => name)).toEqual(['Atlantis', 'Dawning', 'Eden']);
});
