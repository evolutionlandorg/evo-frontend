// Copyright 2018-2021 evolution.land authors & contributors
// SPDX-License-Identifier: Apache-2.0

import React from 'react';
import { Box, Flex, LinkExternal, ScaleFlex, ScaleH1 } from 'components';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { BareProps } from 'components/types';
import { SUPPORTED_LANDS } from 'config/continents';
import { ContinentItem } from './component';

const StyledHeaderBox = styled(Flex)`
  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 2px solid ${({ theme }) => theme.colors.menuLineBorderColor};
  justify-content: flex-start;
  padding: 14px;
  ${({ theme }) => theme.mediaQueries.md} {
    justify-content: center;
  }
`;

const StyledLandsBox = styled(ScaleFlex)`
  align-items: center;
  padding-top: 3rem;
  ${({ theme }) => theme.mediaQueries.sm} {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-around;
  }
`;

const Index: React.FC<BareProps> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <Box className={className}>
      <StyledHeaderBox justifyContent='center' alignItems='center'>
        <ScaleH1>{t('Choose a continent')}</ScaleH1>
        <LinkExternal className='absolute right-4' href='https://docs.evolution.land/getting-started/choose-start-continent'>
          {t('How to Choose')}
        </LinkExternal>
      </StyledHeaderBox>
      <StyledLandsBox>
        {SUPPORTED_LANDS.map((landId) => (
          <ContinentItem key={landId} landId={landId} />
        ))}
      </StyledLandsBox>
    </Box>
  );
};

export default Index;
