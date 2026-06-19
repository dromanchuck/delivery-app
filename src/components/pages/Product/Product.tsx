import React, { createContext, useCallback, useState } from 'react';
import { StatusBar } from 'react-native';

import { IExtraGroup, IProductWithProviderInfo } from 'core';
import { BottomCartIndicator, ProductDetails } from 'organisms';
import { ProductOptionsContainer } from 'molecules';

interface IProps {
  products: IProductWithProviderInfo[];
  currentProduct: IProductWithProviderInfo;
  phone: string;
  maxOrderAmount?: number;
  isCart?: boolean;
  onClose?: () => void;
  ordersStopped?: boolean;
}

export const ProductDetailsContext = createContext<{
  showRequired: boolean;
  selectedExtras: IExtraGroup[];
  showRequiredExtras: () => void;
  setSelectedExtras: (extra: IExtraGroup[]) => void;
  hideRequiredExtras: () => void;
} | null>(null);

export const Product = ({
  currentProduct: defaultProduct,
  phone,
  maxOrderAmount,
  isCart = false,
  onClose,
  ordersStopped,
}: IProps) => {
  const [selectedExtras, setSelectedExtras] = useState<IExtraGroup[]>(defaultProduct?.defaultExtras || []);
  const [showRequired, setShowRequired] = useState(false);

  const showRequiredExtras = useCallback(() => {
    setShowRequired(true);
  }, [setShowRequired]);

  const hideRequiredExtras = useCallback(() => {
    setShowRequired(false);
  }, [setShowRequired]);

  return (
    <ProductDetailsContext.Provider
      value={{ showRequired, showRequiredExtras, hideRequiredExtras, selectedExtras, setSelectedExtras }}>
      <StatusBar barStyle={'light-content'} animated />
      <ProductDetails
        {...{
          ...defaultProduct,
          productId: defaultProduct?.id,
          phone,
          preparationTime: defaultProduct?.preparation_time,
          isCart,
          onClose,
        }}
      />

      <ProductOptionsContainer
        maxOrderAmount={maxOrderAmount}
        currentProduct={defaultProduct}
        ordersStopped={ordersStopped}
        isCart={isCart}>
        <BottomCartIndicator pickBottom={false} />
      </ProductOptionsContainer>
    </ProductDetailsContext.Provider>
  );
};
