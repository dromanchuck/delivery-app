import React, { useCallback, forwardRef, useImperativeHandle } from 'react';
import BottomSheet from 'reanimated-bottom-sheet';
import { View, Text } from 'react-native';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

import { useBottomSheet, useRemotePromise } from 'hooks';
import { COLORS } from 'core/constants';
import { getFontFamily } from 'services/FontService';
import { Button } from 'atoms';

import { MenuItem } from './MenuItem';
import { DotItem } from './DotItem';
import { useDispatch } from 'react-redux';
import { setShowVesselHint } from 'core';
import { SCREEN_HEIGHT } from 'services/PlatformService';

const steps = [
  'Select products, which you would like to receive in a reusable dish',
  'The shop will package these products in reusable dishes accordingly to your selection',
  'Once you have enjoyed your order, return the dishes to any participating shop',
];

export const VesselMenu = forwardRef(({}, ref) => {
  const bottomSheetProps = useBottomSheet(false);
  const { hide } = bottomSheetProps;
  const { t } = useTranslation('vesselMenu');
  const dispatch = useDispatch();

  useImperativeHandle(ref, () => ({ show: bottomSheetProps.show }));

  const [TransitionEnd, resolve] = useRemotePromise();

  const onPress = useCallback(async () => {
    hide();
    await TransitionEnd();
    dispatch(setShowVesselHint(false));
  }, [hide, TransitionEnd]);

  const offsetKey = SCREEN_HEIGHT < 800 ? 'small' : SCREEN_HEIGHT > 844 ? 'high' : 'middle';

  const offsets = {
    small: 50,
    middle: 200,
    high: 350,
  };

  const renderContent = useCallback(() => {
    return (
      <Wrapper>
        <DragIndicator />
        <Title>{t('How reusable dish rental works')}</Title>
        {steps.map((step, index) => (
          <MenuItem key={step} index={index + 1}>
            {t(step)}
          </MenuItem>
        ))}

        <DotItem>{t('If you return the dishes within 14 days, it’s completely free for you')}</DotItem>
        <DotItem>{t('If you don’t return the dishes within 14 days, you will be charged 10 € per dish')}</DotItem>
        <Btn>
          <Button text={t('UNDERSTOOD')} width={91.5} onPress={onPress} />
        </Btn>
      </Wrapper>
    );
  }, [t, onPress]);

  return (
    <>
      {bottomSheetProps.background}
      <BottomSheet
        initialSnap={0}
        renderContent={renderContent}
        snapPoints={[0, SCREEN_HEIGHT - offsets[offsetKey]]}
        {...bottomSheetProps}
        enabledContentGestureInteraction={false}
        enabledBottomInitialAnimation={true}
        onCloseEnd={resolve}
      />
    </>
  );
});

const DragIndicator = styled(View)`
  width: 34;
  height: 4;
  align-self: center;
  margin-top: 8;
`;

const Wrapper = styled(View)`
  background: ${COLORS.eggWhite};
  height: 100%;
  padding-right: 16;
  padding-left: 16;
  z-index: 100;
`;

const Title = styled(Text)`
  font-size: 18px;
  line-height: 28px;
  font-family: ${getFontFamily('AlegreyaSans')};
  color: ${COLORS.charcoal};
  margin-top: 28;
  margin-bottom: 16;
`;

const Btn = styled(View)`
  position: absolute;
  left: 16;
  bottom: 34;
`;
