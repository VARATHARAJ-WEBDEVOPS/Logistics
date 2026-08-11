import { useCallback, useEffect, useState } from 'react';
import { ActiveDispatchesType } from '../models/LogisticsStatsDS/active-dispatches-type';
import { getActiveDispatches } from '../services/logistics-stats-ds';

export const useGetActiveDispatches = () => {
  const [activeDispatches, setActiveDispatches] = useState<ActiveDispatchesType[]>([]);

  const requestActiveDispatches = useCallback(() => {
    let ignore = false;
    getActiveDispatches()
      .then((data) => {
        if (!ignore) {
          setActiveDispatches(data);
        }
      })
    return () => {
      ignore = true;
    }
  }, []);

  useEffect(() => {
    requestActiveDispatches();
  }, [requestActiveDispatches]);

  return { requestLogisticsStatsDSActiveDispatches: requestActiveDispatches, logisticsStatsDSActiveDispatches: activeDispatches, setLogisticsStatsDSActiveDispatches: setActiveDispatches };
}
