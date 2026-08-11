import { ShipmentMonthlyTrendsType } from '../models/LogisticsStatsDSShipmentMonthlyTrends/shipment-monthly-trends-type';

export async function getShipmentMonthlyTrends(): Promise<ShipmentMonthlyTrendsType[]> {
  const response = await fetch('../../static-data/logistics-stats-dsshipment-monthly-trends-shipment-monthly-trends-type.json');
  if (!response.ok) {
    return Promise.resolve([]);
  }
  return response.json();
}
