import React from 'react';
import styled from 'styled-components';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';
import Share from 'react-native-share';

import { FadeTransition, Button, EButtonTheme } from 'atoms';
import { RecommendCode } from './RecommendCode';
import { RecommendProviderTemplate } from './RecommendProviderTemplate';
import { useDispatch, useSelector } from 'react-redux';
import { selectRecommendationProviderStateForm } from 'core/selectors';
import { CurrencyType } from 'core/types';
import { setRecommendProviderFormAction, setRecommendProviderStateForm } from 'core';
import { IRecommendation, setPotentialShopId, setRecommendation } from 'core/reducers/RecommendProviderReducer';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';

interface IProps {
  navigation: StackNavigationProp<{ ConditionsParticipation: undefined }>;
}

export const Recommendation = ({ navigation }: IProps) => {
  const { t } = useTranslation('recommendProvider');

  const dispatch = useDispatch();

  const recommendation = useSelector(selectRecommendationProviderStateForm);
  if (!recommendation) {
    return null;
  }

  const {
    name,
    street,
    city,
    zip_code,
    country,
    valid_to,
    reward_amount,
    referral_link,
  } = recommendation as IRecommendation;

  const shareLink = async () => {
    try {
      const result = await Share.open({ url: referral_link });

      if (result) {
        navigation.navigate('RecommendShopModal', { type: 'SEND' });
      }
    } catch (error) {}
  };

  const goProviders = () => {
    navigation.navigate('Providers');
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
  };

  return (
    <RecommendProviderTemplate
      isClose={true}
      navigation={navigation}
      headerTitle={t('Recommend a shop')}
      isScroll={true}
      title={t('Recommendation generated')}
      subTitle={t('Your recommendation link has been successfully')}
      customGoBackHandler={goProviders}
      fullWidth={true}>
      <Container>
        <RecommendationInfo>
          <Row>
            <Title>{t('Shop name')}:</Title>
            <Value>{name}</Value>
          </Row>
          <Row>
            <Title>{t('Street')}:</Title>
            <Value>{street}</Value>
          </Row>
          <Row>
            <Title>{t('City')}:</Title>
            <Value>{city}</Value>
          </Row>
          <Row>
            <Title>{t('Zip Code')}:</Title>
            <Value>{zip_code}</Value>
          </Row>
          <Row>
            <Title>{t('Country')}:</Title>
            <Value>{country}</Value>
          </Row>
          <Row>
            <Title>{t('Link is valid until')}:</Title>
            <Value>{valid_to}</Value>
          </Row>
          <Row>
            <Title>{t('Your reward')}:</Title>
            <Price>
              <PriceText>
                {reward_amount} {CurrencyType.EUR}
              </PriceText>
            </Price>
          </Row>
        </RecommendationInfo>
        <FooterContainer>
          <RecommendCode code={referral_link} />
          <FadeTransition
            style={{
              width: '100%',
            }}>
            <ButtonWrapper>
              <Button text={t('Share the link now')} onPress={shareLink} theme={EButtonTheme.red} />
            </ButtonWrapper>
          </FadeTransition>
        </FooterContainer>
      </Container>
    </RecommendProviderTemplate>
  );
};
const Container = styled(View)`
  height: auto;
  padding-bottom: 70;
`;

const ButtonWrapper = styled(View)`
  padding-bottom: 90px;
  align-items: center;
`;

const RecommendationInfo = styled(View)`
  margin-bottom: 24px;
  padding-right: 16;
  padding-left: 16;
`;

const Row = styled(View)`
  flex-direction: row;
  padding-bottom: 8px;
  align-items: center;
`;

const Title = styled(Text)`
  color: ${COLORS.tabasco};
  font-size: 18px;
  line-height: 28px;
  width: 55%;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Value = styled(Text)`
  display: flex;
  align-items: center;
  color: ${COLORS.charcoal};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const Price = styled(View)`
  padding: 2px 12px;
  background: ${COLORS.saffron};
`;

const PriceText = styled(Text)`
  color: ${COLORS.charcoal};
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
`;

const FooterContainer = styled(View)`
  height: 100%;
  background: ${COLORS.charcoal};
  padding: 23px 16px 0 16px;
`;
