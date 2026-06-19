import { TFunction } from 'i18next';
import { IExtraGroup } from 'core';

export interface IResult {
  titles: string[];
  totalSum: number;
  counts: number[];
}

export const getGroupExtrasData = (extras: IExtraGroup[]): IResult => {
  return (
    extras &&
    extras.reduce(
      (acc: IResult, curr: IExtraGroup) => {
        const { extras } = curr;

        const { totalSum, counts, titles } = extras.reduce(
          (result: IResult, current) => {
            return {
              ...result,
              totalSum: result.totalSum + current.price,
              titles: [...result.titles, current.name],
              counts: [...result.counts, current.count],
            };
          },
          { titles: [], counts: [], totalSum: 0 },
        );

        return { ...acc, titles: [...acc.titles, ...titles], totalSum, counts: [...acc.counts, ...counts] };
      },
      { titles: [], totalSum: 0, counts: [] },
    )
  );
};

export const prepareIncompatibleIngredients = (ingredients, t: TFunction) => {
  const incompatible = ingredients?.filter(({ client_compatible }) => !client_compatible) || [];
  const incompatibleLength = incompatible.length;

  return incompatibleLength <= 1
    ? incompatible.map(({ name }) => name).join(', ')
    : incompatible
        .slice(0, incompatibleLength - 1)
        .map(({ name }) => name)
        .join(', ') +
        ' ' +
        t('and') +
        ' ' +
        incompatible[incompatibleLength - 1].name;
};
