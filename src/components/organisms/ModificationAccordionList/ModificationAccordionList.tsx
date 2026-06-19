import React from 'react';
import { useSelector } from 'react-redux';
import { View } from 'react-native';

import { IExtraGroup } from 'core';
import { ModificationAccordionItem } from './ModificationAccordionItem';
import { selectExras } from 'selectors';
import { COLORS } from 'core/constants';
import styled from 'styled-components';

interface IProps {
  productId: number;
  selectedExtras: IExtraGroup[];
  isCart?: boolean;
  onMeasurement?: (index: number, y: number) => void;
}

export const ModificationAccordionList = ({ productId, isCart = false, selectedExtras, onMeasurement }: IProps) => {
  const extras = useSelector(selectExras(productId, isCart, selectedExtras));

  return (
    <>
      {extras && extras.length ? (
        <>
          {extras.map((extraGroupItem: IExtraGroup, index: number) => {
            return (
              <View
                key={index}
                onLayout={
                  onMeasurement
                    ? (event) => {
                        onMeasurement(index, event?.nativeEvent?.layout?.y);
                      }
                    : undefined
                }>
                <ModificationAccordionItem
                  extraGroupItem={extraGroupItem}
                  index={index}
                  isCart={isCart}
                  productId={productId}
                  defaultSelectedExtras={selectedExtras}
                />
              </View>
            );
          })}
          <HintLine />
        </>
      ) : null}
    </>
  );
};

const HintLine = styled(View)`
  background: ${COLORS.lightGray};
  width: 100%;
  height: 8px;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-color: ${COLORS.divider};
`;
