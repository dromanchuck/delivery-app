import { IOrderItem } from 'core';

export const formatProducts = (orderItems: IOrderItem[], currency_code: string) =>
  orderItems?.map(
    ({
      product_id,
      product_name,
      price,
      quantity,
      product_logo_url,
      product_modifier_group_items,
      product_price,
      packaging_type,
    }) => ({
      productId: product_id,
      productName: product_name,
      currency: currency_code,
      price,
      count: quantity,
      imageUrl: product_logo_url,
      product_price,
      packaging_type,
      extraProducts: product_modifier_group_items.map(({ product_modifier_group_item, quantity, ...rest }) => ({
        ...product_modifier_group_item,
        count: quantity || 0,
        ...rest,
      })),
    }),
  );
