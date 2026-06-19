import { IState } from '../types';
import { createSelector } from 'reselect';
import { ICategories } from '../reducers/ProvidersReducer';
import { IMap } from 'core/reducers/MapReducer';

export const selectProvidersAndCategories = createSelector(
  ({ providers, auth }: IState) => ({ providers, auth }),
  ({ providers: { lists, categories, loadProvidersAfterLink }, auth: { email } }) => {
    if (categories?.length && categories.find(({ name }) => name === 'No location')) {
      return {
        providers: {},
        categories: [{ name: 'No location' }],
        loadProvidersAfterLink: false,
      };
    }

    const isGuest = !Boolean(email);
    const notEmptyCategories = categories.filter(
      ({ name }: ICategories) =>
        Boolean(lists[name] && lists[name].providers.length) || (name === 'Favorites' && !isGuest),
    );
    const { length } = notEmptyCategories;
    const hasProviders = (length > 1 && !isGuest) || (isGuest && length);

    return {
      providers: lists,
      categories: hasProviders ? notEmptyCategories : [{ name: 'No providers' }],
      loadProvidersAfterLink,
    };
  },
);

export const selectLocations = createSelector(
  ({ map }: IState) => map,
  ({ selectedPin, requestTypeProviders, mapAddress }: IMap) => {
    const isRequestTypeProvidersPolygon = requestTypeProviders === 'POLYGON';

    if (!selectedPin || (selectedPin && selectedPin.hasOwnProperty('location_id'))) {
      return {
        selectedLocation: null,
        filterList: null,
        hasLocationChildren: false,
        selectedLocationFilter: null,
        isRequestTypeProvidersPolygon,
        mapAddress: mapAddress?.address,
        mapCoordinates: mapAddress?.coordinates,
      };
    }

    return {
      selectedLocation: selectedPin,
      filterList: null,
      hasLocationChildren: false,
      selectedLocationFilter: null,
      isRequestTypeProvidersPolygon,
      mapAddress: mapAddress?.address,
      mapCoordinates: mapAddress?.coordinates,
    };
  },
);

export const selectSearchProviders = createSelector(
  ({ providers }: IState) => providers,
  ({ searchText, isSearchLoading, showProvidersListHeader, searchProvidersPagination, searchProviders }) => ({
    searchProviders,
    searchText,
    isLoading: isSearchLoading,
    showProvidersListHeader,
    searchProvidersPagination,
  }),
);

export const selectProviderIsLoading = createSelector(
  ({ providers }: IState) => providers,
  ({ isLoading }) => isLoading,
);

export const selectSearchProductsByProviderId = (providerId: number) =>
  createSelector(
    ({ providers }: IState) => providers,
    ({ searchProviders: providers }) => {
      const provider = providers.find((provider) => providerId === provider.id);

      return provider?.products || [];
    },
  );

export const selectShowRatingReminder = createSelector(
  ({ providers }: IState) => providers,
  ({ showRatingsReminder }) => showRatingsReminder,
);

export const selectCategories = createSelector(
  ({ providers }: IState) => providers,
  ({ categories }) => categories,
);

export const selectProvidersByCategory = (categoryName: string) =>
  createSelector(
    ({ providers }: IState) => providers,
    ({ lists }) => lists[categoryName],
  );

export const selectProvidersListRefreshing = createSelector(
  ({ providers }: IState) => providers,
  ({ isRefreshing }) => isRefreshing,
);
