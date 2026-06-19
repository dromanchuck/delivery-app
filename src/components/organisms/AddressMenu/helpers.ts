import { IAddress } from 'core';

const requiredFieldsSet = new Set(['firstName', 'secondName', 'address1', 'zipCode', 'city', 'phone']);

export const validateForm = (address: IAddress & { phone: string }) => {
  const keys = Object.keys(address);

  return keys.every((key: string) => {
    if (requiredFieldsSet.has(key)) {
      return address[key].trim().length > 0;
    }

    return true;
  });
};
