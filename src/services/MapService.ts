import { Position } from '@turf/helpers';
import Config from 'react-native-config';

import { BaseService } from './BaseService';

class MapService extends BaseService {
  async getLocationString(coordinates: Position) {
    // return this.get(`mapbox.places/-87.921434,42.166602.json?&access_token=${Config.MAP_TOKEN}`);
    return this.get(`mapbox.places/${coordinates[0]},${coordinates[1]}.json?&access_token=${Config.MAP_TOKEN}`);
  }

  async getLocations(text: string) {
    return this.get(`mapbox.places/${text}.json?&access_token=${Config.MAP_TOKEN}`);
  }
}

export const mapService = new MapService();
