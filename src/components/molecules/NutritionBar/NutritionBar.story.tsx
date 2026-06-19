import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { nutritionIndicatorsMock } from 'mock';

import { NutritionBar } from './NutritionBar';

storiesOf('NutritionBar', module).add('Example', () => (
  <SafeAreaView>
    <NutritionBar nutritionIndicators={nutritionIndicatorsMock} />
  </SafeAreaView>
));
