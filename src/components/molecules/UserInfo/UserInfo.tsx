import React from 'react';
import styled from 'styled-components';

import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { DrawerActions, useNavigation } from '@react-navigation/native';

import { Avatar, Icon, EIconsNames } from 'atoms';
import { getFontFamily } from 'services/FontService';
import { IState } from 'core';
import { COLORS } from 'core/constants';
import { logOutAction, unauthorizeAction } from 'core';

export const UserInfo = () => {
  const { t } = useTranslation('userMenu');
  const navigation = useNavigation();
  const { firstName, lastName, imageUrl } = useSelector(({ auth }: IState) => auth);
  const dispatch = useDispatch();

  const logOut = () => {
    dispatch(unauthorizeAction());
    navigation.dispatch(DrawerActions.closeDrawer);

    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });

      dispatch(logOutAction());
    }, 300);
  };

  return firstName ? (
    <UserInfoContainer>
      <UserLogo>
        <Avatar imageUrl={imageUrl} firstName={firstName} lastName={lastName} size={72} />
      </UserLogo>
      <UserInitials>
        <UserNameWrapper>
          <UserFirstName>
            {firstName} {lastName}
          </UserFirstName>
        </UserNameWrapper>
        <ChangePhotoLink activeOpacity={0.6} onPress={() => navigation.navigate('EditAccount')}>
          <ChangePhotoText>{t('Edit Account')}</ChangePhotoText>
        </ChangePhotoLink>
      </UserInitials>
      <IconWrapper>
        <TouchableOpacity activeOpacity={0.8} onPress={logOut}>
          <Icon name={EIconsNames.logout} width={24} height={24} />
        </TouchableOpacity>
      </IconWrapper>
    </UserInfoContainer>
  ) : null;
};

const UserInfoContainer = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-top: 30px;
  padding: 0 16px;
`;

const UserLogo = styled(View)`
  padding-right: 16px;
`;

const UserInitials = styled(View)`
  width: 70%;
`;

const UserNameWrapper = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
`;

const UserFirstName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.charcoal};
`;

const ChangePhotoLink = styled(TouchableOpacity)``;

const ChangePhotoText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 18px;
  line-height: 28px;
  color: ${COLORS.tabasco};
`;

const IconWrapper = styled(View)`
  position: absolute;
  right: 15;
`;
