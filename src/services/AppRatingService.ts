import Config from 'react-native-config';
import * as StoreReview from 'react-native-store-review';
import InAppReview from 'react-native-in-app-review';
import { Alert } from 'react-native';
import { isIOS } from './PlatformService';
import i18next from 'i18next';

class AppRatingService {
  tryToShowRateAppPopUp(providerRating: number, productsRating: Array<{ rating: number }>) {
    if (providerRating === 5 && productsRating.every(({ rating }) => rating >= 4)) {
      this.showRateAppPopUp();
    }
  }

  showRateAppPopUp() {
    if (isIOS) {
      if (StoreReview.isAvailable) {
        StoreReview.requestReview();
      }
    } else {
      if (Config.ENV === 'production') {
        if (InAppReview.isAvailable()) {
          InAppReview.RequestInAppReview();
        }
      } else {
        Alert.alert(
          i18next.t('ratings:rateAppPopUpPlaceholderTitle'),
          i18next.t('ratings:rateAppPopUpPlaceholderText'),
        );
      }
    }
  }
}

export const appRatingService = new AppRatingService();
