import { createSelector } from 'reselect';
import Config from 'react-native-config';

import { IState } from 'core/types';
import { ISettingsItem } from 'core/reducers';

export const selectDefaultUserCalories = createSelector<IState, ISettingsItem[] | null, number>(
  state => state.settings.appSettings,
  appSettings => {
    if (!appSettings) {
      return 0;
    }

    const { value } = appSettings.find(({ name }) => name === 'ClientDefaultDailyCaloriesCount') || {};

    return value ? Number(value) : 0;
  },
);

export const selectIsNeedToUpdate = createSelector(
  (state: IState) => state.settings.appSettings,
  appSettings => {
    if (!appSettings) {
      return false;
    }

    const settings = appSettings?.find(({ name }) => name === 'ClientRequiredAppVersion') || {};
    const currentApiVersion: string | undefined = settings?.value?.split('.')[0];
    const versions = Config.API_VERSION_MAJOR.split(',');

    return !versions.some((version: string) => Number(version.trim()) === Number(currentApiVersion?.trim()));
  },
);

export const selectDefaultLocationId = createSelector(
  ({ settings }: IState) => settings,
  ({ appSettings }) => {
    if (!appSettings) {
      return null;
    }

    const { value } = appSettings.find(({ name }) => name === 'ClientDefaultLocationId') || {};

    return value ? Number(value) : null;
  },
);

export const selectVesselShowMainScreenReminderAfter = createSelector(
  ({ settings: { appSettings } }: IState) => appSettings,
  appSettings => {
    if (!appSettings) {
      return false;
    }

    const { value } = appSettings.find(({ name }) => name === 'VesselShowMainScreenReminderAfter') || {};

    return value ? Number(value) : null;
  },
);
