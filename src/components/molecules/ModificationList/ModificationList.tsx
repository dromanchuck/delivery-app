import React, { useState, memo, useEffect, useCallback, useContext } from 'react';
import { View } from 'react-native';
import styled from 'styled-components';
import { useSelector } from 'react-redux';

import { Modification } from 'molecules/Modification';
import { CheckBoxType } from 'atoms';
import { IExtra, IExtraGroup, IGroup } from 'core';
import { checkIsValidExtra } from 'helpers/cart';
import { selectSelectedExras } from 'core/selectors';
import { COLORS } from 'core/constants';
import { SCREEN_WIDTH } from 'services/PlatformService';
import { ProductDetailsContext } from 'pages/Product/Product';

interface IProps {
  extras: IExtra[];
  isCheckBox: boolean;
  extraGroup: IGroup;
  isCart: boolean;
  productId: number;
  defaultSelectedExtras: IExtraGroup[];
  setHighlightTitle: () => void;
}

export const ModificationList = memo(
  ({
    extras: defaultExtras,
    isCheckBox,
    extraGroup,
    isCart,
    productId,
    setHighlightTitle,
    defaultSelectedExtras,
  }: IProps) => {
    const { count_items_to_select, is_required, can_pick_same_items, id: groupId } = extraGroup;
    const [isValidGroup, setIsValidGroup] = useState(false);
    const { setSelectedExtras } = useContext(ProductDetailsContext);

    const modifications =
      useSelector(selectSelectedExras(productId, isCart, extraGroup.name, defaultSelectedExtras))?.extras || [];

    const defaultExtrasWithSelectedExtras = defaultExtras.map((item) => {
      const selectedItem = modifications.find((extra) => extra.extra_id === item.extra_id);

      if (selectedItem) {
        return { ...item, checked: true, count: selectedItem?.count };
      }

      return item;
    });

    const [extras, setExtras] = useState(defaultExtrasWithSelectedExtras);

    useEffect(() => {
      setSelectedExtras((state: IExtraGroup[]) => {
        const hasGroup = state?.find((group) => group?.extraGroup?.id === groupId);
        const defaultExtras = extras.filter((extra) => extra?.checked || extra?.count);

        if (hasGroup) {
          return state.map((group) => (group.extraGroup.id === groupId ? { ...group, extras: defaultExtras } : group));
        }

        return [...state, { extraGroup, extras: defaultExtras }];
      });

      if (!can_pick_same_items) {
        const selectedExtras = extras.filter((extra) => extra?.checked);
        const extraCount = selectedExtras.length;
        const isValid = checkIsValidExtra(is_required, count_items_to_select, extraCount);

        setIsValidGroup(isValid);
      }

      if (can_pick_same_items) {
        const selectedExtras = extras.filter((extra) => extra?.count > 0);
        const extraCount = selectedExtras.reduce((acc, extra) => extra.count + acc, 0);
        const isValid = checkIsValidExtra(is_required, count_items_to_select, extraCount);

        setIsValidGroup(isValid);
      }
    }, [isCheckBox, checkIsValidExtra, is_required, count_items_to_select, extras, can_pick_same_items]);

    const setModificationHandler = useCallback(
      (extra: IExtra) => (isChecked: boolean) => {
        if (!isCheckBox && isChecked) {
          setExtras(extras.map((item) => ({ ...item, checked: false })));

          return;
        }

        if (isCheckBox && !isChecked && isValidGroup) {
          setHighlightTitle();
          return;
        }

        if (isCheckBox && !isChecked && !isValidGroup) {
          const newState = extras.map((item) => (item.extra_id === extra.extra_id ? { ...item, checked: true } : item));
          const checkedItems = newState.filter((extra) => extra?.checked);

          if (checkedItems.length === count_items_to_select) {
            setIsValidGroup(true);
          }

          setExtras(newState);

          return;
        }

        if (isCheckBox && isChecked) {
          const newState = extras.filter(({ name }) => name !== extra.name);
          setExtras(extras.map((item) => (item.extra_id === extra.extra_id ? { ...item, checked: false } : item)));

          if (newState.length !== count_items_to_select) {
            setIsValidGroup(false);
          }

          return;
        }

        setExtras(
          extras.map((item) =>
            item.extra_id === extra.extra_id ? { ...item, checked: !item.checked } : { ...item, checked: false },
          ),
        );
      },
      [setIsValidGroup, setHighlightTitle, extras, isValidGroup],
    );

    const incrementModificationCount = useCallback(
      (extra: IExtra) => () => {
        const updatedExtras = extras.map((modification) =>
          modification.extra_id === extra.extra_id
            ? { ...modification, count: (modification?.count || 0) + 1, checked: true }
            : modification,
        );

        const extraCount = updatedExtras.reduce(
          (totalCount, currentExtra) => (currentExtra?.count ? totalCount + currentExtra?.count : totalCount),
          0,
        );

        const isValid = checkIsValidExtra(is_required, count_items_to_select, extraCount);

        if (isValid) {
          setIsValidGroup(true);
        }

        setExtras(updatedExtras);
      },
      [extras, setIsValidGroup, checkIsValidExtra, extras, count_items_to_select, setExtras],
    );

    const decrementModificationCount = useCallback(
      (extra: IExtra) => () => {
        const updatedExtras = modifications.reduce((acc: IExtra[], modification: IExtra) => {
          if (modification.extra_id === extra.extra_id && modification?.count - 1 === 0) {
            return acc;
          }

          const currentModification =
            modification.extra_id === extra.extra_id
              ? { ...modification, count: modification?.count - 1 }
              : modification;

          return [...acc, currentModification];
        }, []);

        const extraCount = updatedExtras.reduce(
          (totalCount, currentExtra) => (currentExtra.count ? totalCount + currentExtra.count : totalCount),
          0,
        );

        const isValid = checkIsValidExtra(is_required, count_items_to_select, extraCount);

        if (!isValid) {
          setIsValidGroup(false);
        }

        setExtras(
          extras.map((modification) =>
            modification.extra_id === extra.extra_id
              ? {
                  ...modification,
                  count: (modification?.count || 0) - 1 < 0 ? 0 : modification?.count - 1,
                  checked: (modification?.count || 0) - 1 > 0,
                }
              : modification,
          ),
        );
      },
      [modifications, setIsValidGroup, checkIsValidExtra, extras],
    );

    return (
      <Container>
        {extras.map((extra: IExtra, index: number, arr: IExtra[]) => {
          const { name, description, currency_code, price, available, extra_id, checked, count } = extra;

          return (
            <View key={extra_id}>
              <Modification
                isLast={index === arr.length - 1}
                title={name}
                description={description}
                type={isCheckBox ? CheckBoxType.check : CheckBoxType.radio}
                price={price}
                currency={currency_code}
                available={available}
                productId={productId}
                canPickSameItems={can_pick_same_items}
                isCart={isCart}
                isIncrementDisabled={isValidGroup}
                decrement={decrementModificationCount(extra)}
                increment={incrementModificationCount(extra)}
                onPress={setModificationHandler(extra)}
                extra_id={extra_id}
                extraGroupName={extraGroup.name}
                checked={checked}
                count={count}
              />
              {index !== arr.length - 1 ? <Divider /> : null}
            </View>
          );
        })}
      </Container>
    );
  },
);

const Container = styled(View)``;

const Divider = styled(View)`
  width: ${SCREEN_WIDTH - 72};
  height: 1;
  background: ${COLORS.divider};
  align-self: flex-end;
`;
