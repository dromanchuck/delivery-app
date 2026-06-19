import React, { memo, useState, useCallback, useLayoutEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Slider as NativeSlider } from '@miblanchard/react-native-slider';
import { COLORS } from 'core/constants';

interface IProps {
  onSlideComplete?: (val: number) => void;
  onSlide?: (val: number) => void;
  initialValue?: number;
  value?: number;
  needToReset?: boolean;
  minimumValue?: number;
  maximumValue?: number;
}

export const Slider = memo(
  ({ needToReset, value, initialValue, onSlide, onSlideComplete, minimumValue, maximumValue }: IProps) => {
    const [internalValue, setInternalValue] = useState(initialValue);

    useLayoutEffect(() => {
      if (needToReset) {
        setInternalValue(initialValue);
      }
    }, [initialValue, needToReset]);

    const onSlideHandler = useCallback(
      ([nextValue]) => {
        if (value !== undefined) {
          onSlide?.(nextValue);
        } else {
          setInternalValue(() => {
            onSlide?.(nextValue);
            return nextValue;
          });
        }
      },
      [onSlide, value],
    );

    const onSlideCompleteHander = useCallback(
      ([nextValue]) => {
        onSlideComplete?.(nextValue);
      },
      [onSlideComplete],
    );

    return (
      <NativeSlider
        step={1}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        minimumTrackTintColor={COLORS.tabasco}
        maximumTrackTintColor={COLORS.eggWhite}
        trackStyle={styles.track}
        thumbStyle={styles.thumb}
        value={value || internalValue}
        onValueChange={onSlideHandler}
        onSlidingComplete={onSlideCompleteHander}
      />
    );
  },
);

const styles = StyleSheet.create({
  track: { height: 2 },
  thumb: {
    backgroundColor: COLORS.tabasco,
    borderWidth: 4,
    borderColor: COLORS.charcoal,
    width: 16,
    height: 16,
    borderRadius: 16,

    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 4,
    elevation: 4,
  },
});
