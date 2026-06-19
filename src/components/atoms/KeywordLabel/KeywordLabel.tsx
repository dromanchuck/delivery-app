import React, { memo, useCallback, useEffect, useState, useRef } from 'react';
import { Text, Image } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';

import { COLORS } from 'core/constants';
import { IKeyword } from 'core/types';

interface IProps {
  label?: IKeyword;
  isProduct?: boolean;
}

export const KeywordLabel = memo(({ label, isProduct = false }: IProps) => {
  const [imageWidth, setImageWidth] = useState(0);
  const [imageHeight, setImageHeight] = useState(0);

  useEffect(() => {
    if (label && label.image_url) {
      Image.getSize(label.image_url, (width, height) => {
        requestAnimationFrame(() => setImageWidth(width));
        requestAnimationFrame(() => setImageHeight(height));
      });
    }
  }, [label, isProduct, setImageWidth]);

  return label ? (
    label.image_url && imageWidth ? (
      <LabelIcon
        progressiveRenderingEnabled
        source={{ uri: label.image_url }}
        style={{ aspectRatio: imageHeight > 0 ? imageWidth / imageHeight : 1 }}
      />
    ) : (
      <Label>{label?.name.trim()}</Label>
    )
  ) : null;
});

const LabelIcon = styled(Image)<{ isProduct?: boolean }>`
  margin-right: 16;
  max-height: 24;
  height: 100%;
`;

const Label = ({ children }: { children: string }) => {
  const [measure, setMeasure] = useState(0);
  const measureRef = useRef(false);

  const onLayout = useCallback(
    (event) => {
      if (!measureRef.current) {
        setMeasure(event.nativeEvent.layout.width);

        measureRef.current = true;
      }
    },
    [setMeasure, measureRef],
  );

  return (
    <LabelComponent
      style={{ opacity: measure > 0 ? 1 : 0, width: measure > 150 ? 150 : undefined }}
      onLayout={onLayout}>
      {children}
    </LabelComponent>
  );
};

const LabelComponent = styled(Text)`
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('WorkSans', 700)};
  text-transform: uppercase;
  font-size: 12px;
  line-height: 16px;
  padding: 4px 8px;
  height: 24;
  background: ${COLORS.tabasco};
  margin-right: 16;
`;
