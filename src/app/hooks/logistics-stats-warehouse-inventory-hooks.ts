import { useCallback, useEffect, useState } from 'react';
import { getWarehouseInventory } from '../services/logistics-stats-warehouse-inventory';
import { WarehouseInventoryType } from '../models/LogisticsStatsWarehouseInventory/warehouse-inventory-type';

export const useGetWarehouseInventory = () => {
  const [warehouseInventory, setWarehouseInventory] = useState<WarehouseInventoryType[]>([]);

  const requestWarehouseInventory = useCallback(() => {
    let ignore = false;
    getWarehouseInventory()
      .then((data) => {
        if (!ignore) {
          setWarehouseInventory(data);
        }
      })
    return () => {
      ignore = true;
    }
  }, []);

  useEffect(() => {
    requestWarehouseInventory();
  }, [requestWarehouseInventory]);

  return { requestLogisticsStatsWarehouseInventoryWarehouseInventory: requestWarehouseInventory, logisticsStatsWarehouseInventoryWarehouseInventory: warehouseInventory, setLogisticsStatsWarehouseInventoryWarehouseInventory: setWarehouseInventory };
}
