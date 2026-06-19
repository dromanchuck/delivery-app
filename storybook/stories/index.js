import React from 'react';

import { Text } from 'react-native';

import { storiesOf } from '@storybook/react-native';

import { action } from '@storybook/addon-actions';

import { linkTo } from '@storybook/addon-links';

// eslint-disable-next-line import/extensions

import Button from './Button';

import CenterView from './CenterView';

import Welcome from './Welcome';

import 'atoms/Icon/Icon.story';
import 'atoms/Input/Input.story';
import 'atoms/Button/Button.story';
import 'atoms/Selector/Selector.story';
import 'atoms/Tag/Tag.story';
import 'atoms/ViewToggle/ViewToggle.story';
import 'atoms/Counter/Counter.story';
import 'atoms/CheckBox/CheckBox.story';
import 'atoms/SmallButton/SmallButton.story';
import 'atoms/Tabs/Tabs.story';
import 'atoms/LikeButton/LikeButton.story';
import 'atoms/Rating/Rating.story';
import 'atoms/Star/Star.story';
import 'atoms/SocialButton/SocialButton.story';
import 'atoms/StatusProvider/StatusProvider.story';
import 'atoms/Header/Header.story';

import 'molecules/ProviderCard/ProviderCard.story';
import 'molecules/FilterSection/FilterSection.story';
import 'molecules/ProductCard/ProductCard.story';
import 'molecules/NutritionBar/NutritionBar.story';
import 'molecules/NutritionStatRow/NutritionStatRow.story';
import 'molecules/ProductOptions/ProductOptions.story';
import 'molecules/Modification/Modification.story';
import 'molecules/ModificationAccordion/ModificationAccordion.story';
import 'molecules/BottomIndicator/BottomIndicator.story';
import 'molecules/MenuProductCard/MenuProductCard.story';
import 'molecules/MenuProviderCard/MenuProviderCard.story';
import 'molecules/Tags/Tags.story';
import 'molecules/RatingProductCard/RatingProductCard.story';
import 'molecules/ProviderLocation/ProviderLocation.story';
import 'molecules/NotificationModal/NotificationModal.story';
import 'molecules/MenuOrderRow/MenuOrderRow.story';
import 'molecules/OrderCurrentState/OrderCurrentState.story';
import 'molecules/PopUp/PopUp.story';

import 'organisms/PaymentMethods/PaymentMethods.story';
import 'organisms/FoundProvidersList/FoundProvidersList.story';
import 'organisms/LanguageMenu/LanguageMenu.story';
import 'organisms/CartPickUpField/CartPickUpField.story';
import 'organisms/ExtraPage/ExtraPage.story';
import 'organisms/OrderDetails/OrderDetails.story';

import 'pages/TermsOfUse/TermsOfUse.story';
import 'pages/EmailForm/EmailForm.story';
import 'pages/RegistrationForm/RegistrationForm.story';
import 'pages/Welcome/Welcome.story';
import 'pages/AuthForm/AuthForm.story';
import 'pages/EditAccount/EditAccount.story';
import 'pages/EditProfile/EditProfile.story';
import 'pages/ChangePassword/ChangePassword.story';
import 'pages/EatingHabits/EatingHabits.story';
import 'pages/PaymentsScreen/PaymentsScreen.story';
import 'pages/Messages/Messages.story';
import 'pages/Ratings/Ratings.story';
import 'pages/Favorites/Favorites.story';
import 'pages/RateOrder/RateOrder.story';
import 'pages/OrderHistory/OrderHistory.story';

storiesOf('Welcome', module).add('to Storybook', () => <Welcome showApp={linkTo('Button')} />);

storiesOf('Button', module)
  .addDecorator(getStory => <CenterView>{getStory()}</CenterView>)

  .add('with text', () => (
    <Button onPress={action('clicked-text')}>
      <Text>Hello Button</Text>
    </Button>
  ))

  .add('with some emoji', () => (
    <Button onPress={action('clicked-emoji')}>
      <Text>😀 😎 👍 💯</Text>
    </Button>
  ));
