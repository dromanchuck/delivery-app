import { EIconsNames } from 'atoms';
import { NativeMethods } from 'core';
import { PaymentType } from 'core/reducers/CartReducer';

export const getBrandName = (name: string): EIconsNames => {
  if (name === NativeMethods.ApplePay) {
    return EIconsNames.applePay;
  }

  if (name === NativeMethods.GooglePay) {
    return EIconsNames.googlePay;
  }

  if (name.toUpperCase() === PaymentType.PAYPAL) {
    return EIconsNames.payPal;
  }

  return name as EIconsNames;
};
