/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import GrandShow from '../App';
import { render } from '@testing-library/react-native';



test('render test', () => {
  const { getByTestId, getByText } = render(<GrandShow /> as any);
  expect(getByTestId('app-content')).toBeTruthy();
  expect(getByText(/Hello, Dinesh/)).toBeTruthy();
})