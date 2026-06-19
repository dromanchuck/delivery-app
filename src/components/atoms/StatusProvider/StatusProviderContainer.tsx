import React, { useState, useEffect } from 'react';
import moment from 'moment';

import { IWorkingHours } from 'core/reducers/ProvidersReducer';

import { prepareWorkingHours } from 'helpers';
import { IProps, StatusProvider } from './StatusProvider';
import { IWorkingHoursCurrentInfo } from 'core/types';

interface IContainer extends IProps {
  workingHours: IWorkingHours[];
}

export const StatusProviderContainer = (props: IContainer) => {
  const { workingHours, time_zone, infoStopAcceptingOrders } = props;

  const { workingHoursCurrentInfo } = prepareWorkingHours(workingHours, time_zone);
  const [workingHoursCurrentInfoState, setWorkingHoursCurrentInfoState] = useState(workingHoursCurrentInfo);

  const [now, setNow] = useState(moment().format('HH:mm'));
  const { ordersStopped } = infoStopAcceptingOrders;

  useEffect(() => {
    const timerId = setInterval(() => {
      if (ordersStopped) {
        return false;
      }

      const { workingHoursCurrentInfo: currentInfo } = prepareWorkingHours(workingHours, time_zone);
      const currentTime = moment().format('HH:mm');

      if (now !== currentTime) {
        setNow(currentTime);
        setWorkingHoursCurrentInfoState(currentInfo);
      }
    }, 60000);

    return () => clearInterval(timerId);
  }, [workingHours, time_zone]);

  useEffect(() => {
    const { workingHoursCurrentInfo: currentInfo } = prepareWorkingHours(workingHours, time_zone);

    setWorkingHoursCurrentInfoState(currentInfo);
  }, [workingHours, time_zone]);

  return (
    <StatusProvider {...props} workingHoursCurrentInfo={workingHoursCurrentInfoState as IWorkingHoursCurrentInfo} />
  );
};
