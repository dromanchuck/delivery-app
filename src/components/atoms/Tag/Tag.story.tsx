import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';
import { boolean, text } from '@storybook/addon-knobs';

import { EIconsNames } from 'atoms';

import { Tag } from './Tag';

storiesOf('Tag', module).add('Example', () => (
  <SafeAreaView>
    <Tag text={text('text', '5 min.')} icon={EIconsNames.star} isActive={boolean('isActive', false)} />
  </SafeAreaView>
));
