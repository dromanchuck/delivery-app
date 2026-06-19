import React, { useCallback, useState } from 'react';
import styled from 'styled-components';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { View, Text, Keyboard, SectionList } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getFontFamily } from 'services/FontService';
import { SearchInput } from 'atoms';
import { ISearchProvider, IProduct } from 'core';
import { selectProductsCategories } from 'selectors';
import { useOnceCallback } from 'hooks';
import { ProductCard } from 'molecules';
import { COLORS } from 'core/constants';

interface IProps {
  navigation: StackNavigationProp<{
    Provider: ISearchProvider;
    SearchProducts: { providerId: number; productId: number; categoryName: string; providerName: string };
    Providers: undefined;
  }>;
  route: {
    params: {
      providerName: string;
      providerId: number;
    };
  };
}

const onScrollBeginDrag = () => Keyboard.dismiss();

const getProductsBySearch = (text: string, products: IProduct[]) =>
  products?.filter(product => product?.productName.toLowerCase().includes(text.toLowerCase()));

export const SearchProducts = ({ navigation, route }: IProps) => {
  const { t } = useTranslation('providersList');
  const [searchText, setSearchText] = useState('');
  const { products: lists, allCategories: categories } = useSelector(selectProductsCategories);
  const { providerName, providerId } = route.params;

  const allProductsMap: { [key: string]: IProduct[] } = categories.reduce(
    (acc: { [key: string]: IProduct[] }, current) => {
      if (current.name === 'Favorites') {
        return acc;
      }

      const filteredProducts = getProductsBySearch(searchText, lists[current.name]);

      if (filteredProducts.length) {
        return { ...acc, [current.name]: filteredProducts };
      }

      return acc;
    },
    {},
  );

  const cancel = useOnceCallback(() => {
    navigation.goBack();
  });

  const reset = useCallback(() => {
    setSearchText('');
  }, [setSearchText]);

  const onChangeHandler = useCallback((text: string) => setSearchText(text), [setSearchText]);
  const insets = useSafeAreaInsets();

  const renderHeader = useCallback(
    ({ section: { name, data } }) => (data.length ? <CategoryName>{name}</CategoryName> : null),
    [],
  );

  const sectionData = categories.map(item => {
    return { data: allProductsMap[item.name] || [], ...item };
  });

  const renderItem = useCallback(
    ({ item: product, section }) => {
      return (
        <ProductCard
          key={product.productName}
          {...product}
          providerName={providerName}
          providerId={providerId}
          routeName="SearchProducts"
          searchText={searchText}
          categoryName={section.name}
          name={product?.productName}
        />
      );
    },
    [providerName, providerId, searchText],
  );

  return (
    <Wrapper>
      <Header style={{ paddingTop: insets.top || 15 }}>
        <SearchInput
          searchText={searchText}
          onChange={onChangeHandler}
          placeholder={`${t('Search at')} ${providerName}`}
          onPress={cancel}
          onClearPress={reset}
        />
      </Header>
      <SectionList
        sections={sectionData}
        renderSectionHeader={renderHeader}
        renderItem={renderItem}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
        keyboardDismissMode={'on-drag'}
        keyboardShouldPersistTaps="handled"
        onScrollBeginDrag={onScrollBeginDrag}
        initialNumToRender={10}
      />
    </Wrapper>
  );
};

const Wrapper = styled(View)`
  flex: 1;
`;

const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  flex-direction: row;
  background: ${COLORS.charcoal};
  padding: 0px 16px 16px;
`;

const CategoryName = styled(Text)`
  font-family: ${getFontFamily('WorkSans', 700)};
  margin-bottom: 20;
  color: ${COLORS.charcoal};
  margin-left: 12;
  font-size: 18px;
  line-height: 32px;
  letter-spacing: -0.315px;
  text-transform: uppercase;
`;
