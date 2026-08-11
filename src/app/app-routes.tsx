import { redirect } from 'react-router-dom';
import OverviewDashboard from './overview-dashboard/overview-dashboard';
import ShipmentsTracker from './shipments-tracker/shipments-tracker';
import InventoryGrid from './inventory-grid/inventory-grid';

export const routes = [
  { index: true, loader: () => redirect('overview-dashboard') },
  { path: 'overview-dashboard', element: <OverviewDashboard />, text: 'Overview Dashboard' },
  { path: 'shipments-tracker', element: <ShipmentsTracker />, text: 'Shipments Tracker' },
  { path: 'inventory-grid', element: <InventoryGrid />, text: 'Inventory Grid' }
];
