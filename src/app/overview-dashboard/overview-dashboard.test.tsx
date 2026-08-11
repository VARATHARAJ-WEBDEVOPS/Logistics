import { beforeAll, expect, test, vi } from 'vitest';
import { render } from '@testing-library/react';
import OverviewDashboard from './overview-dashboard';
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

test('renders OverviewDashboard component', () => {
  const wrapper = render(<OverviewDashboard />);
  expect(wrapper).toBeTruthy();
});