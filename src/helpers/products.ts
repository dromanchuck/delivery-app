import { IExtraGroupResponse, IExtraGroup, IProductRowData, IProduct } from 'core';
import { IKeyword } from 'core/types';

export const prepareExtras = (extrasResponse: IExtraGroupResponse[]): IExtraGroup[] => {
  return extrasResponse.map(
    ({ modifierGroup, items }: IExtraGroupResponse): IExtraGroup => ({
      extraGroup: modifierGroup,
      extras: items.map(({ item_id, ...rest }) => ({
        extra_id: item_id,
        ...rest,
      })),
    }),
  );
};

export const prepareProductItem = (productItemResponse: IProductRowData) => {
  const {
    id,
    name,
    weight,
    description,
    rating,
    price,
    preparation_time,
    logo_url,
    custom_fields,
    currency,
    favorite,
    likes,
    providerName,
    providerId,
    available,
    non_availability_reason,
    background_url,
  } = productItemResponse;

  return {
    id,
    productName: name,
    weight,
    description,
    price,
    rating,
    preparationTime: preparation_time,
    background_url,
    logo_url,
    ingredients: [],
    nutrition: [],
    currency,
    favorite,
    likes,
    providerName,
    providerId,
    available,
    nonAvailableReason: non_availability_reason,
    additives: [],
    ingredients: custom_fields?.ingredients || [],
    nutrition: custom_fields?.nutritions || [],
    additives: custom_fields?.additives || [],
  };
};

export const getSelectedExtras = (extraGroups: IExtraGroup[]) => {
  return extraGroups?.reduce((acc: IExtraGroup[], curr) => {
    const { extraGroup, extras } = curr;

    if (extraGroup.is_pre_select_first_item) {
      const defaultExtras = extras.filter(({ available }) => available);
      return [
        ...acc,
        { ...curr, extras: [extraGroup.can_pick_same_items ? { ...defaultExtras[0], count: 1 } : defaultExtras[0]] },
      ];
    }

    return acc;
  }, []);
};

export const PRODUCT_ITEM_HEIGHT = 125;

const logoOffset = 0;
const descriptionOffset = 48;
const labelsOffset = 24;

export const calculateProductCardHeight = (description?: string, logo?: string, hasLabel?: boolean) => {
  const values = [description, logo, hasLabel];
  const offsets = [descriptionOffset, logoOffset, labelsOffset];

  return values.reduce((acc, value, index) => (value ? acc + offsets[index] : acc), PRODUCT_ITEM_HEIGHT);
};

export const getProductsHeight = (products: IProduct[] = []) =>
  products.reduce((acc: number, product) => {
    const label = product?.keywords?.find((item: IKeyword) => item?.type === 'LABEL');

    const hasLabel =
      product?.vessel_settings?.is_available_for_customer_package ||
      product?.vessel_settings?.is_available_for_julienne_vessels ||
      Boolean(label);

    return acc + calculateProductCardHeight(product?.description, product?.logo_url, hasLabel);
  }, 0);
