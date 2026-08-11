import { useCallback, useEffect, useState } from 'react';
import { getShipmentMonthlyTrends } from '../services/logistics-stats-dsshipment-monthly-trends';
import { ShipmentMonthlyTrendsType } from '../models/LogisticsStatsDSShipmentMonthlyTrends/shipment-monthly-trends-type';

export const useGetShipmentMonthlyTrends = () => {
  const [shipmentMonthlyTrends, setShipmentMonthlyTrends] = useState<ShipmentMonthlyTrendsType[]>([]);

  const requestShipmentMonthlyTrends = useCallback(() => {
    let ignore = false;
    getShipmentMonthlyTrends()
      .then((data) => {
        if (!ignore) {
          setShipmentMonthlyTrends(data);
        }
      })
    return () => {
      ignore = true;
    }
  }, []);

  useEffect(() => {
    requestShipmentMonthlyTrends();
  }, [requestShipmentMonthlyTrends]);

  return { requestLogisticsStatsDSShipmentMonthlyTrendsShipmentMonthlyTrends: requestShipmentMonthlyTrends, logisticsStatsDSShipmentMonthlyTrendsShipmentMonthlyTrends: shipmentMonthlyTrends, setLogisticsStatsDSShipmentMonthlyTrendsShipmentMonthlyTrends: setShipmentMonthlyTrends };
}
