//@TODO move it to the helpers folder + describe provider response type

import { IRateProduct } from 'core/reducers/UserRatingsReducer';
import { getSelectedExtras, prepareExtras } from 'helpers/products';

export const prepareProducts = (products: IRateProduct[]) => {
  return products.map((product: IRateProduct) => {
    const { modifier_groups, provider_phone, custom_fields, provider_name, provider_id, name, ...rest } = product;
    const extraGroups = prepareExtras(modifier_groups);
    const selectedExtras = getSelectedExtras(extraGroups);

    const customFields = {
      additives: custom_fields?.additives || [],
      ingredients: custom_fields?.ingredients || [],
      nutrition: custom_fields?.nutritions || [],
    };

    return {
      ...rest,
      extraGroups,
      selectedExtras,
      phone: provider_phone,
      custom_fields: customFields,
      providerName: provider_name,
      providerId: provider_id,
      productName: name,
    };
  });
};
