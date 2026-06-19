import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { PopUp } from './PopUp';
import { EIconsNames } from 'atoms';
import { action } from '@storybook/addon-actions';

storiesOf('PopUp', module)
  .add('success', () => (
    <SafeAreaView style={{ backgroundColor: '#000', flex: 1 }}>
      <PopUp
        image={EIconsNames.successMeal}
        imageWidth={235}
        imageHeight={164}
        text={'Enjoy your meal! Looking forward for your next order'}
        onClose={action('Click')}
      />
    </SafeAreaView>
  ))
  .add('cancel', () => (
    <SafeAreaView style={{ backgroundColor: '#000', flex: 1 }}>
      <PopUp
        image={EIconsNames.cancelMeal}
        imageWidth={246}
        imageHeight={171}
        text={`Sorry, that you couldn't pick up your order`}
        onClose={action('Click')}
      />
    </SafeAreaView>
  ));
