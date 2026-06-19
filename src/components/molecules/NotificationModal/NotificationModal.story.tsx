import React from 'react';
import { storiesOf } from '@storybook/react-native';
import { SafeAreaView } from 'react-native';

import { NotificationModal } from './NotificationModal';
import { Icon, EIconsNames } from 'atoms';

storiesOf('NotificationModal', module).add('Example', () => (
  <SafeAreaView>
    <NotificationModal
      title={'Push notification'}
      text={'Would you like to enable push notification?'}
      icon={EIconsNames.pushNotifications}
    />
  </SafeAreaView>
));
