import React from 'react';
import { SafeAreaView } from 'react-native';

import { storiesOf } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';

import { Icon, EIconsNames } from 'atoms';

import { Header } from './Header';

storiesOf('Header', module).add('Example', () => (
  <SafeAreaView>
    <Header text={'awesome header'} onPress={action('click')}>
      <Icon name={EIconsNames.rightArrowBlack} width={20} height={20} />
    </Header>
  </SafeAreaView>
));
