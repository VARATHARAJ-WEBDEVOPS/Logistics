import { beforeAll, expect, test, vi } from 'vitest';
import { render } from '@testing-library/react';
import InventoryGrid from './inventory-grid';
import 'element-internals-polyfill';
import { setupTestMocks } from '../../setupTests';

beforeAll(() => {
  setupTestMocks();
})

// Mock API response
const mockResponse = {
  json: () => new Promise((resolve) => resolve({}))
};
globalThis.fetch = vi.fn().mockResolvedValue(mockResponse);

test('renders InventoryGrid component', () => {
  const wrapper = render(<InventoryGrid />);
  expect(wrapper).toBeTruthy();
});