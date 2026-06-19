import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { NutritionStatRow } from './NutritionStatRow';

storiesOf('NutritionBar', module).add('Example', () => (
  <SafeAreaView>
    <NutritionStatRow title={'Calories'} value={300} percentage={30} measure={'KCal'} />
  </SafeAreaView>
));
