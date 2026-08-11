import { beforeAll, expect, test } from 'vitest';
import { render } from '@testing-library/react';
import ShipmentsTracker from './shipments-tracker';
import 'element-internals-polyfill';
import { setupTestMocks } from '../../setupTests';

beforeAll(() => {
  setupTestMocks();
})

test('renders ShipmentsTracker component', () => {
  const wrapper = render(<ShipmentsTracker />);
  expect(wrapper).toBeTruthy();
});