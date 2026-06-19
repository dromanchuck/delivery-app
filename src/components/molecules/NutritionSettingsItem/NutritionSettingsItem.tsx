import React, { useEffect, ComponentProps, useCallback, memo, useMemo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ListItem, EIconsNames, Icon, Slider, Button } from 'atoms';
import styled, { css } from 'styled-components';
import { getFontFamily } from 'services/FontService';
import { useTranslation } from 'react-i18next';
import { NutritionItem } from 'core/selectors';
import { COLORS } from 'core/constants';
const roundTo = require('round-to');

interface IProps extends ComponentProps<typeof ListItem> {
  onResetPress: (id: number | string) => void;
  onValueUpdate: (id: number | string, nextValue: number) => void;
  needToReset?: boolean;
  changeState: (id: string, nextValue: number) => void;
  index?: number;
  item: NutritionItem;
  internalValue: number;
}

export const NutritionSettingsItem = memo(
  ({
    onResetPress,
    onValueUpdate,
    needToReset,
    divider,
    item: { units, id, description, name, value, defaultValue, iconUrl },
    internalValue,
    changeState,
    ...listItemProps
  }: IProps) => {
    const { t } = useTranslation('nutritionsSettings');
    const maxValue = useMemo(() => roundTo(defaultValue * 2, 0), [defaultValue]);

    const setInternalValue = useCallback(
      nextValue => {
        changeState(String(id), nextValue);
      },
      [changeState, id],
    );

    useEffect(() => {
      if (needToReset) {
        changeState(String(id), value || defaultValue);
      }
    }, [changeState, defaultValue, id, needToReset, value]);

    const onValueUpdateHander = useCallback(
      (nextValue: number) => {
        onValueUpdate(String(id), nextValue);
      },
      [id, onValueUpdate],
    );

    const onResetPressHandler = useCallback(() => {
      setInternalValue(defaultValue);
      onResetPress(id);
    }, [defaultValue, id, onResetPress, setInternalValue]);

    const leftElement = useMemo(() => {
      if (id === 'calories') {
        return (
          <IconContainerCalories>
            <Icon color={COLORS.tabasco} name={EIconsNames.calories} width={14.5} height={21.3} />
          </IconContainerCalories>
        );
      }

      return iconUrl ? (
        <IconContainer>
          <ItemImage source={{ uri: iconUrl }} />
        </IconContainer>
      ) : null;
    }, [iconUrl, id]);

    return (
      <ListItem
        {...listItemProps}
        leftElement={leftElement}
        headerContainerStyle={listItemHeaderContainerStyle}
        rightElement={<ResetButton text={t('Reset')} containerStyle={styles.button} onPress={onResetPressHandler} />}
        title={name}
        subtitle={
          <SubtitleContainer>
            <BigSubtitle>{internalValue}</BigSubtitle>
            <Subtitle> {units}</Subtitle>
          </SubtitleContainer>
        }>
        <ListItemContentContainer>
          <Slider
            onSlide={setInternalValue}
            minimumValue={Math.min(maxValue, 1)}
            maximumValue={maxValue}
            onSlideComplete={onValueUpdateHander}
            value={internalValue}
          />
          {description ? <Description>{description}</Description> : null}
        </ListItemContentContainer>
        {divider ? <Divider isFirst={listItemProps.isFirst} /> : null}
      </ListItem>
    );
  },
);

const listItemHeaderContainerStyle = css`
  padding: 16px 16px 0;
  align-items: flex-start;
`;

const ListItemContentContainer = styled(View)`
  padding: 0 16px 16px;
`;

const Description = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 400)};
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.charcoalLight};
  margin-top: -5px;
`;

const SubtitleContainer = styled(View)`
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
`;

const BigSubtitle = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const Subtitle = styled(Text)`
  font-size: 16px;
  line-height: 20px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 700)};
`;

const Divider = styled(View)<{ isFirst?: boolean }>`
  height: 1px;
  background-color: ${COLORS.charcoalMedium};
  margin-left: ${({ isFirst }) => (isFirst ? 0 : 16)}px;
`;

const ResetButton = styled(Button)`
  font-size: 14px;
  font-family: ${getFontFamily('WorkSans')};
  line-height: 20px;
  text-align: center;
`;

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.charcoalMedium,
    borderWidth: 0,
    width: 70,
    height: 24,
  },
});

const IconContainer = styled(View)`
  width: 40;
  height: 40;
  justify-content: center;
  align-items: flex-start;
  border-radius: 20;
`;

const ItemImage = styled(Image)`
  width: 24;
  height: 24;
`;

const IconContainerCalories = styled(IconContainer)`
  padding-left: 5px;
`;
