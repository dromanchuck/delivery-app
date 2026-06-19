import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components';

import { storiesOf } from '@storybook/react-native'
import { action } from '@storybook/addon-actions'
import { text, boolean } from '@storybook/addon-knobs';

import { Input } from './Input'

storiesOf('Input', module).add('Example', () => (
    <Wrapper>
        <Input
            value={text('value', 'text')}
            onChangeHandler={() => action('Test input!')}
            label="Label"
            isValid={boolean('isValid', false)}
        />
    </Wrapper>
));

const Wrapper = styled(View)`
    padding-top: 100px;
    height: 100%;
    background: #352356;
`