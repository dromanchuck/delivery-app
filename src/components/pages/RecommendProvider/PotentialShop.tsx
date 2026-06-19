import React, { memo, useEffect } from 'react';
import styled from 'styled-components';
import { Text, TouchableOpacity, Animated, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import i18next from 'i18next';

import { Button, EButtonTheme } from 'atoms';
import { RecommendCardProvider } from './RecommendCardProvider';
import { RecommendProviderTemplate } from './RecommendProviderTemplate';
import { useDispatch, useSelector } from 'react-redux';
import { selectSelected, selectUserLocation } from 'core/selectors';
import { RecommendCardBanner } from './RecommendCardBanner';
import {
  createRecommendationProviderId,
  setPotentialShopId,
  setRecommendation,
  setRecommendProviderFormAction,
  setRecommendProviderStateForm,
} from 'core/reducers/RecommendProviderReducer';
import { selectRecommendationSum } from 'core/selectors/RecommendProviderSelector';
import { getProviderLocations } from 'helpers';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  navigation: StackNavigationProp<{ ConditionsParticipation: undefined }>;
}

export const PotentialShop = memo(({ navigation }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  const dispatch = useDispatch();

  const { amount, currency } = useSelector(selectRecommendationSum);
  const shop = useSelector(selectSelected);
  const userCoordinates = useSelector(selectUserLocation);

  const submit = () => {
    dispatch(createRecommendationProviderId());
  };

  const goToConditionsParticipation = () => {
    navigation.navigate('ConditionsParticipation');
  };

  const title = t('You know the Owner?');
  const subTitle = t(
    'Recommend this shop to join delivery-app and as soon as the shop joins, you will receive from us',
  );
  const text = t('Before recommending a shop, please read the Conditions of Participation');

  useEffect(() => {
    dispatch(
      setRecommendProviderFormAction({
        name: '',
        street: '',
        zip_code: '',
        city: '',
        country: 'Germany',
      }),
    );
  }, [dispatch]);

  const distance =
    shop && shop.coordinates && userCoordinates && userCoordinates?.latitude !== 0 && userCoordinates?.longitude !== 0
      ? getProviderLocations(
          [userCoordinates?.latitude, userCoordinates?.longitude],
          [shop.coordinates.coordinates[1], shop.coordinates.coordinates[0]],
          'kilometers',
        )
      : null;

  const customGoBackHandler = () => {
    dispatch(
      setRecommendProviderFormAction({
        name: '',
        street: '',
        zip_code: '',
        city: '',
        country: 'Germany',
      }),
    );
    dispatch(setRecommendation(null));
    dispatch(setPotentialShopId(null));
    dispatch(setRecommendProviderStateForm({ loading: false, success: false, error: false }));
    navigation.goBack();
  };

  return (
    <RecommendProviderTemplate
      navigation={navigation}
      headerTitle={t('Recommend a shop')}
      isScroll={true}
      fullWidth
      customGoBackHandler={customGoBackHandler}>
      <Container>
        <RecommendCardProvider shop={{ ...shop, distance }} />
        <Separator />
        <RecommendCardBanner
          title={title}
          subTitle={subTitle}
          text={text}
          value={Number(amount) as number}
          currency={currency as string}
        />
        <ButtonCardContainer>
          <ConditionsText>{t('By proceeding, you agree to the')}</ConditionsText>
          <ConditionsLinkBox>
            <ConditionsLink onPress={goToConditionsParticipation}>
              <CustomLink>{t('Conditions of participation')}</CustomLink>
            </ConditionsLink>
            {i18next.language === 'de' && <ConditionsText> {t('einverstanden')}</ConditionsText>}
          </ConditionsLinkBox>

          <ButtonWrapper>
            <Button text={t('Generate Recommendation')} onPress={submit} theme={EButtonTheme.red} isFullWidth={true} />
          </ButtonWrapper>
        </ButtonCardContainer>
      </Container>
    </RecommendProviderTemplate>
  );
});

const Container = styled(View)`
  align-items: center;
  height: auto;
  width: 100%;
  padding-bottom: 70;
`;
const ConditionsLink = styled(TouchableOpacity)`
  font-size: 14px;
  line-height: 20px;
  color: #afafaf;
`;

const ButtonWrapper = styled(Animated.View)`
  width: 100%;
  padding-bottom: 60px;
`;
const ConditionsText = styled(Text)`
  text-align: center;
  color: ${COLORS.charcoal};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const CustomLink = styled(ConditionsText)`
  color: ${COLORS.green};
`;

const ConditionsLinkBox = styled(View)`
  padding-top: 5px;
  padding-bottom: 24px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

const ButtonCardContainer = styled(View)`
  width: 100%;
  background-color: ${COLORS.lightGray};
  border-top-width: 1px;
  border-top-color: ${COLORS.divider};
  padding: 24px 16px 0;
`;

const Separator = styled(View)`
  height: 8px;
  background-color: ${COLORS.lightGray};
  width: 100%;
  border-bottom-width: 1px;
  border-bottom-color: ${COLORS.divider};
`;
