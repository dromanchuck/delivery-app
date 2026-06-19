import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import styled from 'styled-components';
import { View, Keyboard, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import ButtomSheet from 'reanimated-bottom-sheet';

import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';

import { Button, EButtonTheme } from 'atoms';
import { StripeHint, BottomSheetHeader } from 'molecules';

import { isIOS, SCREEN_HEIGHT } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { useKeyboardListener } from 'hooks/useKeyboardListener';
import { useBottomSheet, usePaymentsError } from 'hooks';
import { stripeService } from 'services/StripeService';
import { paymentService } from 'services/PaymentService';
import { addCardError, addCard, ICard, PaymentMethodType, setCartPaymentMethod, PaymentType } from 'core';
import { selectCards } from 'core/selectors';

import { useCardForm } from './useCardForm';
import { Form } from './Form';

interface IProps {
  isCart?: boolean;
}

export const NewCardForm = forwardRef(({ isCart = false }: IProps, formRef) => {
  const { t } = useTranslation('newCardForm');

  const {
    cardNumber,
    date,
    cvv,
    name,
    isLoading,
    setIsLoading,
    resetForm,
    setNameHandler,
    setCvvHandler,
    setDateHandler,
    setCardNumberHandler,
  } = useCardForm();

  const buttonTranslateY = useSharedValue(0);
  const cards = useSelector(selectCards) || [];
  const dispatch = useDispatch();
  const firstInputRef = useRef(null);

  const { background, ref, callbackNode, show, hide } = useBottomSheet();

  useImperativeHandle(formRef, () => ({ show, hide }));
  usePaymentsError();

  useKeyboardListener(
    event => {
      const duration = event.duration || 100;
      buttonTranslateY.value = withTiming(isIOS ? -event.endCoordinates.height + 15 : -event.endCoordinates.height, {
        duration,
      });
    },
    event => {
      const duration = event.duration || 100;

      buttonTranslateY.value = withTiming(0, { duration });
    },
  );

  const attachCard = async (id: string, needAttach: boolean, addInCart: boolean = false) => {
    try {
      const res = await paymentService.saveCard(id, needAttach, PaymentMethodType.CARD);
      const cardData = res?.data;

      if (needAttach && cards.length === 0) {
        await paymentService.setDefaultPaymentMethod(cardData?.payment_method_id);
      }

      const isAlreadyAdded = cards?.find((card: ICard) => {
        return card.fingerprint === cardData?.fingerprint;
      });

      if (isAlreadyAdded) {
        setIsLoading(false);

        dispatch(addCardError({ message: 'same payment' }));
      } else {
        dispatch(
          addCard({
            id: cardData?.payment_method_id,
            brand: cardData?.brand,
            lastFour: cardData?.last_four,
            fingerprint: cardData?.fingerprint,
          }),
        );

        if (addInCart) {
          dispatch(setCartPaymentMethod({ type: PaymentType.STRIPE, paymentId: cardData?.payment_method_id }));
        }

        hide();
        setIsLoading(false);
      }
    } catch (error: any) {
      if (error?.response?.data?.message) {
        dispatch(addCardError(error?.response?.data));
      }

      setIsLoading(false);
    }
  };

  const saveCard = async () => {
    if (cardNumber && name && date && cvv) {
      setIsLoading(true);
      Keyboard.dismiss();

      const [month, year] = date.split('/');

      try {
        const newCard = await stripeService.createPaymentMethod({
          exp_month: Number(month),
          exp_year: Number(year),
          cvc: cvv,
          number: cardNumber,
          name,
        });

        if (newCard) {
          const {
            data: { id },
          } = newCard;

          if (isCart) {
            Alert.alert(t('Save card'), t('Do you want to save this card for further orders?'), [
              {
                text: t('Yes'),
                onPress: () => {
                  attachCard(id, true, isCart);
                },
              },

              {
                text: t('No'),
                style: 'cancel',
                onPress: () => {
                  attachCard(id, false, isCart);
                },
              },
            ]);
          } else {
            await attachCard(id, true);
          }
        }
      } catch (error: any) {
        dispatch(addCardError(error?.response?.data));

        setIsLoading(false);
      }
    }
  };

  const style = useAnimatedStyle(() => {
    return { transform: [{ translateY: buttonTranslateY.value }] };
  }, [buttonTranslateY]);

  const renderContent = () => {
    return (
      <Wrapper>
        <Form
          ref={firstInputRef}
          cardNumber={cardNumber}
          date={date}
          cvv={cvv}
          name={name}
          setCardNumber={setCardNumberHandler}
          setName={setNameHandler}
          setCvv={setCvvHandler}
          setDate={setDateHandler}
        />
        <StripeHint />
        <ButtonWrapper style={style}>
          <Button isLoading={isLoading} text={t('Add card')} onPress={saveCard} theme={EButtonTheme.red} width={83.5} />
        </ButtonWrapper>
      </Wrapper>
    );
  };

  return (
    <>
      {background}
      <ButtomSheet
        ref={ref}
        snapPoints={[0, SCREEN_HEIGHT - 100]}
        callbackNode={callbackNode}
        renderHeader={() => <BottomSheetHeader onPress={hide} text={t('New card')} />}
        renderContent={renderContent}
        onCloseEnd={resetForm}
        onOpenEnd={() => firstInputRef?.current?.focus()}
        enabledContentGestureInteraction={false}
      />
    </>
  );
});

const Wrapper = styled(View)`
  background: ${COLORS.eggWhite};
  width: 100%;
  height: 100%;
`;

const ButtonWrapper = styled(Animated.View)`
  align-items: center;
  position: absolute;
  bottom: ${heightPercentageToDP(5)};
  width: 100%;
`;
