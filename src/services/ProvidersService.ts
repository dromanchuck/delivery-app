import { BaseService } from './BaseService';
import qs from 'qs';
import { ILocationParams } from 'core';

interface IFiltersConfig {
  userPreparation: string;
  userRating: string;
  userSort: string;
  userIncompatible: boolean;
  userIsProvidersClosed: boolean;
  orderTypes: string[];
  isActiveVessels: boolean;
}

interface IRateProvider {
  order_id: number;
  rating: number;
}

class ProvidersService extends BaseService {
  public async getCategoriesByLocation({
    locationId,
    filterConfig,
    latitude,
    longitude,
  }: {
    locationId: string;
    filterConfig: IFiltersConfig;
    latitude?: number;
    longitude?: number;
  }) {
    const { userPreparation, userRating, userIsProvidersClosed, orderTypes, isActiveVessels } = filterConfig || {};
    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const config = {
      location_id: locationId,
      hide_incompatible: false,
      max_preparation_time: userPreparation,
      min_rating: userRating,
      working_state,
      load_providers: true,
      include_children_location: true,
      latitude,
      longitude,
      size: 20,
      ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
    };

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');
    const queryString = qs.stringify(config, { addQueryPrefix: true });

    return this.get(`categories${queryString}${order_types}`);
  }

  public async getCategoriesByCoordinates({
    latitude,
    longitude,
    distance = 25000,
    filterConfig,
  }: {
    latitude: number;
    longitude: number;
    distance: number;
    filterConfig: any;
  }) {
    const { userPreparation, userRating, userSort, userIsProvidersClosed, orderTypes, isActiveVessels } =
      filterConfig || {};

    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const sort = userSort
      ? `${userSort === 'time' ? 'leadTime' : userSort},${userSort === 'rating' ? 'desc' : 'asc'}`
      : undefined;

    const config = {
      latitude,
      longitude,
      hide_incompatible: false,
      max_preparation_time: userPreparation,
      min_rating: userRating,
      working_state,
      load_providers: true,
      sort,
      distance,
      ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
    };

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');

    const queryString = qs.stringify(config, { addQueryPrefix: true });

    return this.get(`categories${queryString}${order_types}`);
  }

  public async getProvidersByCategory({
    locationId,
    filterConfig,
    isFavorite,
    categoryId,
    page,
    latitude,
    longitude,
  }: {
    locationId: number;
    filterConfig: IFiltersConfig;
    isFavorite: boolean;
    categoryId?: number;
    page?: number;
    latitude?: number;
    longitude?: number;
  }) {
    const { userPreparation, userRating, userSort, userIsProvidersClosed, orderTypes, isActiveVessels } =
      filterConfig || {};

    const sort = userSort
      ? `${userSort === 'time' ? 'leadTime' : userSort},${userSort === 'rating' ? 'desc' : 'asc'}`
      : undefined;

    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const config = {
      latitude,
      longitude,
      favorite: isFavorite ? 'PROVIDERS' : undefined,
      location_id: locationId,
      provider_category_id: categoryId,
      hide_incompatible: false,
      max_preparation_time: userPreparation,
      min_rating: userRating,
      sort: sort,
      page,
      include_children_location: true,
      working_state,
      ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
    };

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');

    const queryString = qs.stringify(
      categoryId
        ? {
            ...config,
            provider_category_id: categoryId,
          }
        : config,
      { addQueryPrefix: true },
    );

    return this.get(`${queryString}${order_types}`);
  }

  public async getProvidersByCategoryAndCoordinates({
    filterConfig,
    isFavorite,
    categoryId,
    page,
    latitude,
    longitude,
    distance = 25000,
  }: {
    latitude: number;
    longitude: number;
    filterConfig: IFiltersConfig;
    isFavorite?: boolean;
    categoryId?: number;
    page?: number;
    distance: number;
  }) {
    const { userPreparation, userRating, userSort, userIsProvidersClosed, orderTypes, isActiveVessels } =
      filterConfig || {};

    const sort = userSort
      ? `${userSort === 'time' ? 'leadTime' : userSort},${userSort === 'rating' ? 'desc' : 'asc'}`
      : undefined;

    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const config = {
      favorite: isFavorite ? 'PROVIDERS' : undefined,
      latitude,
      longitude,
      provider_category_id: categoryId,
      hide_incompatible: false,
      max_preparation_time: userPreparation,
      min_rating: userRating,
      sort: sort,
      page,
      size: 20,
      distance,
      working_state,
      ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
    };

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');

    const queryString = qs.stringify(
      categoryId
        ? {
            ...config,
            provider_category_id: categoryId,
          }
        : config,
      { addQueryPrefix: true },
    );

    return this.get(`${queryString}${order_types}`);
  }

  public async getProvidersProducts(providerId: number) {
    return this.get(`${providerId}/products`);
  }

  public async getProvidersProductsByCategory(providerId: number, categoryId: number) {
    return this.get(`${providerId}/products/categories/${categoryId}`);
  }

  public async getFavoritesProducts(providerId: number) {
    return this.get(`${providerId}/products/favorites`);
  }

  public async getClosestLocations(params: ILocationParams) {
    const queryString = qs.stringify(params, { addQueryPrefix: true });
    return this.get(`locations${queryString}`);
  }

  public async addLocationToFavorites(locationId: number) {
    return this.post(`locations/${locationId}/favorites`, {});
  }

  public async deleteLocationFromFavorites(locationId: number) {
    return this.remove(`locations/${locationId}/favorites`);
  }
  public async getSearchProviders({
    searchText = '',
    size,
    page,
    locationId,
    longitude,
    latitude,
  }: {
    searchText: string;
    size: number;
    page: number;
    locationId?: number;
    longitude?: number;
    latitude?: number;
  }) {
    return this.get(
      `search?search=${searchText}&size=${size}&page=${page}${locationId ? `&location_id=${locationId}` : ``}${
        longitude ? `&longitude=${longitude}` : ``
      }${latitude ? `&latitude=${latitude}` : ``}`,
    );
  }

  public async addProviderToFavorites(id: number) {
    const url: string = `${id}/favorites`;
    return this.post(url);
  }

  public async removeProviderFromFavorites(id: number) {
    const url: string = `${id}/favorites`;
    return this.remove(url);
  }

  public async rateProvider(id: number, data: IRateProvider) {
    return this.post(`${id}/rating`, data);
  }

  public async getProviderById(id: number) {
    return this.get(`${id}`);
  }

  public async getLocationsChildren(id: number) {
    return this.get(`locations/${id}/children`);
  }

  public async getProvidersByLocationId(location_id: number) {
    return this.get(`?location_id=${location_id}&include_children_location=true&size=200`);
  }

  public async getLocationsByTextSearch({
    searchText,
    page = 0,
    coordinates: { latitude, longitude },
  }: {
    searchText: string;
    page: number;
    coordinates: any;
  }) {
    return this.get(`locations?latitude=${latitude}&longitude=${longitude}&query=${searchText}&page=${page}`);
  }

  public async getMarkers(polygon: any) {
    const queryString = qs.stringify({ polygon: JSON.stringify(polygon) }, { addQueryPrefix: true });
    return this.get(`markers${queryString}`);
  }

  public async getLocationInfo({ locationId }: { locationId: number }) {
    return this.get(`locations/${locationId}`);
  }

  public async getProvidersByPolygon({
    filterConfig,
    polygon,
    isFavorite,
    categoryId,
    page,
    latitude,
    longitude,
  }: any) {
    const { userPreparation, userRating, userSort, userIsProvidersClosed, orderTypes, isActiveVessels } =
      filterConfig || {};

    const sort =
      !isFavorite && userSort
        ? `${userSort === 'time' ? 'leadTime' : userSort},${userSort === 'rating' ? 'desc' : 'asc'}`
        : undefined;

    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const config = {
      favorite: isFavorite ? 'PROVIDERS' : undefined,
      provider_category_id: categoryId,
      hide_incompatible: false,
      max_preparation_time: userPreparation,
      min_rating: userRating,
      sort: sort,
      page,
      size: 20,
      locationPolygon: JSON.stringify(polygon),
      working_state,
      latitude,
      longitude,
      ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
    };

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');

    const queryString = qs.stringify(
      categoryId
        ? {
            ...config,
            provider_category_id: categoryId,
          }
        : config,
      { addQueryPrefix: true },
    );

    return this.get(`${queryString}${order_types}`);
  }

  public async getCategoriesByPolygon({ polygon, filterConfig, latitude, longitude, isFavorite }: any) {
    const { userPreparation, userRating, userSort, userIsProvidersClosed, orderTypes, isActiveVessels } =
      filterConfig || {};

    const working_state = !userIsProvidersClosed ? 'ALL' : 'OPEN_NOW';

    const sort = userSort
      ? `${userSort === 'time' ? 'leadTime' : userSort},${userSort === 'rating' ? 'desc' : 'asc'}`
      : undefined;

    const queryString = qs.stringify(
      {
        hide_incompatible: false,
        max_preparation_time: userPreparation,
        min_rating: userRating,
        working_state,
        locationPolygon: JSON.stringify(polygon),
        load_providers: true,
        latitude,
        longitude,
        favorite: isFavorite ? 'PROVIDERS' : undefined,
        sort: sort,
        size: 20,
        ...(isActiveVessels && { is_active_vessels: isActiveVessels }),
      },
      { addQueryPrefix: true },
    );

    const order_types = orderTypes.reduce((acc: string, curr: string) => acc + `&order_types=${curr}`, '');

    return this.get(`categories/${queryString}${order_types}`);
  }

  public async getProviderBySlug(slug: string) {
    return this.get(`slugs/${slug}`);
  }
}

export const providersService = new ProvidersService();
