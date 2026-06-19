import React, { useState } from 'react';
import styled from 'styled-components';
import { View, Text, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import ImagePicker from 'react-native-image-crop-picker';
import { openSettings } from 'react-native-permissions';

import { getFontFamily } from 'services/FontService';
import { MenuListRow, ScreenHeader } from 'molecules';
import { Avatar, Icon, EIconsNames } from 'atoms';
import { getProfile } from 'selectors';
import { validateAvatar } from 'helpers';
import { unauthorizeAction, changeAvatarAction, deleteAccountAction, logOutAction } from 'core';
import { useOnceCallback } from 'hooks';

import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{
    Welcome: undefined;
    EditProfilePage: undefined;
    ChangePasswordPage: undefined;
    PaymentsScreen: undefined;
    HabitsPage: undefined;
    EditProfile: undefined;
    ChangePassword: undefined;
    EatingHabits: undefined;
    NutritionSettings: undefined;
    Notifications: undefined;
  }>;
}

export const EditAccount = ({ navigation }: IProps) => {
  const { t } = useTranslation('editAccount');
  const { t: avatarErrors } = useTranslation('avatarErrors');
  const { t: tEditAccount } = useTranslation('editProfile');

  const { firstName, lastName, imageUrl } = useSelector(getProfile);
  const [errorMessage, setErrorMessage] = useState('');

  const dispatch = useDispatch();

  const deleteAccount = () => {
    dispatch(deleteAccountAction());
    dispatch(unauthorizeAction());

    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
      dispatch(logOutAction());
    }, 150);
  };

  const deleteAccountHandler = () => {
    Alert.alert(tEditAccount('Delete profile'), tEditAccount('Are you sure?'), [
      {
        text: tEditAccount('Cancel'),
        onPress: () => {
          return;
        },
      },
      { text: tEditAccount('Delete'), onPress: () => deleteAccount() },
    ]);
  };

  const changeAvatarHandler = async () => {
    setErrorMessage('');

    try {
      const value = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });

      const image = Array.isArray(value) ? value[0] : value;

      const validationError = validateAvatar(image);

      if (validationError) {
        setErrorMessage(validationError);
        return;
      }

      dispatch(changeAvatarAction(image));
    } catch (error: any) {
      if (error.message.includes('Please allow access')) {
        Alert.alert(t('Please allow access to your photos'), '', [
          { text: t('No') },
          { text: t('Yes'), onPress: openSettings },
        ]);
      }
    }
  };

  const goBackHandler = useOnceCallback(navigation.goBack);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <EditAccountContainer>
        <ScreenHeader
          text={t('Edit Account')}
          onPress={goBackHandler}
          titleStyle={{ color: COLORS.charcoal }}
          background={COLORS.transparent}>
          <Icon name={EIconsNames.arrowLeftBlack} width={24} height={24} />
        </ScreenHeader>

        <UserInfoContainer>
          <UserLogo>
            <Avatar imageUrl={imageUrl} firstName={firstName} lastName={lastName} size={80} />
          </UserLogo>
          <UserInitials>
            <UserNameWrapper>
              <UserFirstName>
                {firstName} {lastName}
              </UserFirstName>
            </UserNameWrapper>
            <ChangePhotoLink activeOpacity={0.6} onPress={changeAvatarHandler}>
              <ChangePhotoText>{t('Change Photo')}</ChangePhotoText>
            </ChangePhotoLink>
            {errorMessage ? <ErrorMessage>{avatarErrors(errorMessage)}</ErrorMessage> : null}
          </UserInitials>
        </UserInfoContainer>
        <Separator />
        <MenuListRow text={t('Edit Profile')} onPress={() => navigation.navigate('EditProfile')}>
          <Icon name={EIconsNames.pen} width={24} />
        </MenuListRow>
        <MenuListRow text={t('Change Password')} onPress={() => navigation.navigate('ChangePassword')}>
          <Icon name={EIconsNames.lock} width={24} />
        </MenuListRow>
        <MenuListRow text={t('Preferences')} onPress={() => navigation.navigate('EatingHabits')}>
          <Icon name={EIconsNames.select} width={24} />
        </MenuListRow>
        <MenuListRow text={t('Nutrition settings')} onPress={() => navigation.navigate('NutritionSettings')}>
          <Icon name={EIconsNames.nutritionSettings} width={20} />
        </MenuListRow>
        <MenuListRow
          withSeparator={false}
          text={t('Notifications')}
          onPress={() => navigation.navigate('Notifications')}>
          <Icon name={EIconsNames.notifications} width={20} />
        </MenuListRow>
        <Separator />
        <MenuListRow
          chevron={false}
          withSeparator={false}
          text={tEditAccount('Delete profile')}
          color={COLORS.tabasco}
          onPress={deleteAccountHandler}>
          <Icon name={EIconsNames.deleteAccount} />
        </MenuListRow>
      </EditAccountContainer>
      <Footer />
    </>
  );
};

const EditAccountContainer = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.beige};
`;

const UserInfoContainer = styled(View)`
  align-items: center;
  margin-top: 20px;
  padding: 0 16px 20px;
`;

const UserLogo = styled(View)``;

const UserInitials = styled(View)`
  margin-top: 8px;
  align-items: center;
`;

const UserNameWrapper = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
`;

const UserFirstName = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 700)};
  font-size: 24px;
  line-height: 36px;
  color: ${COLORS.charcoal};
`;

const ChangePhotoLink = styled(TouchableOpacity)``;

const ChangePhotoText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.tabasco};
`;

const ErrorMessage = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 12px;
  line-height: 12px;
  letter-spacing: -0.28px;
  color: ${COLORS.tabasco};
`;

const Separator = styled(View)`
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.beige};
  border-top-width: 1px;
  border-top-color: ${COLORS.beige};
  height: 10px;
  background-color: ${COLORS.divider};
`;

const Footer = styled(View)`
  background: ${COLORS.divider};
  flex: 1;
`;
