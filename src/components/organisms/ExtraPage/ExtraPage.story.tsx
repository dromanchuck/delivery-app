import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { ExtraPage } from './ExtraPage';
import { EIconsNames, Button } from 'atoms';

const onPress = () => {};

storiesOf('ExtraPage', module).add('Example 500', () => (
  <SafeAreaView>
    <ExtraPage
      text={'Please be patient or try again later'}
      title={'Internal Server Error'}
      statusError={500}
      icon={EIconsNames.error}
      width={126}
      height={100}>
      <Button onPress={onPress} text={'Try again'} />
    </ExtraPage>
  </SafeAreaView>
));
