import React from 'react';
import styled from 'styled-components';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView, View } from 'react-native';
import { action } from '@storybook/addon-actions';

import { Selector, EIconsNames } from 'atoms';

import { FilterSection } from './FilterSection';

const MockChildren = () => (
  <SelectRow>
    <Selector text={'All'} onPress={onSetRating('all')} />
    <Selector text={'3 '} icon={EIconsNames.starBlack} onPress={action('Press')} />
    <Selector text={'4 '} icon={EIconsNames.starBlack} onPress={action('Press')} />
    <Selector text={'5 '} icon={EIconsNames.starBlack} onPress={action('Press')} />
  </SelectRow>
);

storiesOf('FilterCardSection', module).add('Example', () => (
  <SafeAreaView>
    <FilterSection heading={'Lowest rating'}>
      <MockChildren />
    </FilterSection>
  </SafeAreaView>
));

const SelectRow = styled(View)`
  padding-top: 8px;
  padding-bottom: 8px;
  flex-direction: row;
  justify-content: space-between;
`;
