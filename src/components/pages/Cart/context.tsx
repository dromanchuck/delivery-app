import { createContext } from 'react';

import { IExtraGroup } from 'core';

interface IUpdateCart {
  providerId: number;
  productId: number;
  count: number;
  extras: IExtraGroup[];
}

interface IContext {
  deleteProduct: (providerId: number, productId: number, extras: IExtraGroup[]) => void;
  updateCart: (params: IUpdateCart) => void;
}

export const Context = createContext<IContext>({ deleteProduct: () => {}, updateCart: () => {} });
