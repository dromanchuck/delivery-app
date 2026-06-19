import React from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { selectProductsWithPackaging } from 'core/selectors';
import { applyForAllProductPackaging, changeProductPackaging, ICartProduct } from 'core';
import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

import { SwitchElement } from './SwitchElement';
import { Section, SectionDescription } from './Section';

interface IProps {
  isDelivery: boolean;
}

export const PackagingSection = ({ isDelivery }: IProps) => {
  const { ownPackagingProducts, julienneVesselsProducts, isSomeProductsPackaged, allProducts } = useSelector(
    selectProductsWithPackaging,
  );

  const dispatch = useDispatch();
  const { t } = useTranslation('ecoGame');

  const changeProductPackagingHandler = (productId: number, type: string) => (isSelected: boolean) => {
    requestAnimationFrame(() => dispatch(changeProductPackaging({ productId, type, isSelected })));
  };

  const onPressApplyForAll = (type: string) => (isSelected: boolean) => {
    requestAnimationFrame(() => dispatch(applyForAllProductPackaging({ type, isSelected })));
  };

  const renderApplyForAllSwitch = ({ type, isSelected }: { type: string; isSelected: boolean }) => (
    <SwitchElement
      withBorder={true}
      name={t('Apply for all listed products')}
      value={isSelected}
      onChange={onPressApplyForAll(type)}
      fontFamily={getFontFamily('Alegreya', 400)}
    />
  );

  return (!isDelivery ? allProducts.length > 0 : julienneVesselsProducts.length > 0) ? (
    <Section
      title={t('Avoid disposable dishes')}
      description={t('Disposable dishes causes the most amount of waste')}
      isActive={isSomeProductsPackaged}>
      {julienneVesselsProducts.length ? (
        <>
          <ProductDescriptionText>{t('These products can be packed in reusable dishes')}</ProductDescriptionText>
          {julienneVesselsProducts.length > 1 &&
            renderApplyForAllSwitch({
              type: 'JULIENNE_VESSEL',
              isSelected: julienneVesselsProducts.every(product => product.packaging_type),
            })}
          {julienneVesselsProducts.map((product: ICartProduct, index) => (
            <SwitchElement
              withBorder={index !== julienneVesselsProducts.length - 1}
              name={product?.productCount > 1 ? `${product.productCount}x ${product.productName}` : product.productName}
              value={Boolean(product.packaging_type)}
              onChange={changeProductPackagingHandler(product.productId, 'JULIENNE_VESSEL')}
            />
          ))}
        </>
      ) : null}
      {!isDelivery && ownPackagingProducts.length ? (
        <>
          <ProductDescriptionText>{t('These products can be packed in your own dishes')}</ProductDescriptionText>
          {ownPackagingProducts.length > 1 &&
            renderApplyForAllSwitch({
              type: 'CUSTOMER_OWN',
              isSelected: ownPackagingProducts.every(product => product.packaging_type),
            })}
          {ownPackagingProducts.map((product: ICartProduct, index) => (
            <SwitchElement
              withBorder={index !== julienneVesselsProducts.length - 1}
              name={product?.productCount > 1 ? `${product.productCount}x ${product.productName}` : product.productName}
              value={Boolean(product.packaging_type)}
              onChange={changeProductPackagingHandler(product.productId, 'CUSTOMER_OWN')}
            />
          ))}
        </>
      ) : null}
    </Section>
  ) : null;
};

const ProductDescriptionText = styled(SectionDescription)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-size: 16px;
  line-height: 24px;
  color: ${COLORS.charcoal};
  margin-top: 24;
`;
