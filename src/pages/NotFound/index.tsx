// Copyright 2018-2021 evolution.land authors & contributors
// SPDX-License-Identifier: Apache-2.0

import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const StyledNotFound = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 64px);
  justify-content: center;
`;

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <StyledNotFound>
      <h1>404</h1>
      <Link to='/'>{t('Choose a continent')}</Link>
    </StyledNotFound>
  );
};

export default NotFound;
