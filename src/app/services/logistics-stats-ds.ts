import { ActiveDispatchesType } from '../models/LogisticsStatsDS/active-dispatches-type';

export async function getActiveDispatches(): Promise<ActiveDispatchesType[]> {
  const response = await fetch('../../static-data/logistics-stats-ds-active-dispatches-type.json');
  if (!response.ok) {
    return Promise.resolve([]);
  }
  return response.json();
}
