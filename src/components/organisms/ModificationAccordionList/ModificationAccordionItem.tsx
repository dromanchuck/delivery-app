import React, { useState, useCallback, memo, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TFunction } from 'i18next';

import { IExtraGroup } from 'core';
import { ModificationAccordion, ModificationList } from 'molecules';
import { checkIsValidExtra } from 'helpers/cart';
import { ProductDetailsContext } from 'pages/Product/Product';

interface IProps {
  extraGroupItem: IExtraGroup;
  index: number;
  isCart: boolean;
  productId: number;
  defaultSelectedExtras: IExtraGroup[];
}

const getModificationMessage = (isRequired: boolean, countItemsToSelect: number, t: TFunction) => {
  if (isRequired) {
    return t('Select') + ' ' + countItemsToSelect;
  }

  return t('Select up to ') + countItemsToSelect;
};

export const ModificationAccordionItem = memo(
  ({ extraGroupItem, index, isCart, productId, defaultSelectedExtras }: IProps) => {
    const { t } = useTranslation('productDetailes');
    const [highlightTitle, setHighlightTitle] = useState(false);

    const setHighlightTitleHandler = useCallback(() => {
      setHighlightTitle(true);
    }, [setHighlightTitle]);

    const {
      extraGroup,
      extraGroup: { name, is_required, count_items_to_select },
      extras,
    } = extraGroupItem;

    const isCheckBox = count_items_to_select !== 1;
    const context = useContext(ProductDetailsContext);
    const { selectedExtras } = context;

    const isValid = checkIsValidExtra(
      is_required,
      count_items_to_select,
      selectedExtras && selectedExtras[index]?.extras ? selectedExtras[index]?.extras?.length : 0,
    );

    return (
      <ModificationAccordion
        title={name}
        index={index + 1}
        key={name}
        message={getModificationMessage(is_required, count_items_to_select, t)}
        isRequired={is_required}
        length={extras.length}
        isValid={isValid}
        highlightTitle={highlightTitle}>
        <ModificationList
          isCheckBox={isCheckBox}
          extras={extras}
          extraGroup={extraGroup}
          setHighlightTitle={setHighlightTitleHandler}
          isCart={isCart}
          productId={productId}
          defaultSelectedExtras={defaultSelectedExtras}
        />
      </ModificationAccordion>
    );
  },
);
