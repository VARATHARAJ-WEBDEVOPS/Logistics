import { WarehouseInventoryType } from '../models/LogisticsStatsWarehouseInventory/warehouse-inventory-type';

export async function getWarehouseInventory(): Promise<WarehouseInventoryType[]> {
  const response = await fetch('../../static-data/logistics-stats-warehouse-inventory-warehouse-inventory-type.json');
  if (!response.ok) {
    return Promise.resolve([]);
  }
  return response.json();
}
