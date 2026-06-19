import React from 'react';

import { Avatar as MemeberLogo } from 'react-native-elements';
import { getInitials } from 'helpers';
import { COLORS } from 'core/constants';

interface IProps {
  imageUrl: string;
  size: 'small' | 'medium' | 'large' | 'xlarge' | number;
  firstName?: string;
  lastName?: string;
}

export const Avatar = ({ imageUrl, firstName, lastName, size }: IProps) => {
  return imageUrl ? (
    <MemeberLogo
      placeholderStyle={{ backgroundColor: COLORS.lightGray }}
      rounded
      source={{ uri: imageUrl }}
      size={size}
    />
  ) : (
    <MemeberLogo
      overlayContainerStyle={{ backgroundColor: COLORS.charcoal }}
      titleStyle={{ color: COLORS.eggWhite }}
      rounded
      title={getInitials(firstName, lastName)}
      size={size}
    />
  );
};
