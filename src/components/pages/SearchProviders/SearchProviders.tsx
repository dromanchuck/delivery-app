import React, { useEffect, useCallback, useState, useRef, useMemo } from 'react';
import styled from 'styled-components';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { View, StatusBar, Keyboard } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/core';

import { EIconsNames, SearchInput, InfoScreen, FollowKeyboardElement } from 'atoms';
import { getSearchProviders, getSearchProvidersPagination } from 'core';
import { selectProvidersByCategory, selectUserLocation } from 'selectors';

import { FoundProvidersList } from 'organisms';
import { selectSearchProviders } from 'core/selectors';
import { COLORS } from 'core/constants';
import { isIOS } from 'services/PlatformService';

export const SearchProviders = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation('providersList');

  const [searchText, setSearchText] = useState('');
  const navigation = useNavigation();
  const mountedRef = useRef(false);

  const providers = useSelector(selectProvidersByCategory('All'))?.providers || [];
  const providerIds = useMemo(() => providers?.map(item => item.id), [providers]);

  const {
    searchProviders,
    isLoading,
    searchProvidersPagination: { page, totalPages },
  } = useSelector(selectSearchProviders);

  const userCoordinates = useSelector(selectUserLocation);
  const insets = useSafeAreaInsets();
  const isActiveSearchBehavior = !searchProviders.length && !searchText.length;
  const title = isActiveSearchBehavior ? t('What would you like?') : t('No results');
  const text = isActiveSearchBehavior ? t('Enter data to search') : t('SorrySearchProviders');

  useEffect(() => {
    if (mountedRef.current) {
      if (searchText.length >= 1 && searchText.trim().length) {
        dispatch(getSearchProviders({ searchText, page: 0, providerIds }));
      } else if (searchText.trim().length === 0) {
        dispatch(getSearchProviders({ searchText, page: 0, providerIds }));
      }
    } else {
      mountedRef.current = true;
    }
  }, [searchText, dispatch, mountedRef]);

  const onChangeHandler = useCallback(
    (text: string) => {
      setSearchText(text);
    },
    [setSearchText, dispatch],
  );

  const nextPage = useCallback(() => {
    dispatch(getSearchProvidersPagination({ searchText, page: page + 1, providerIds }));
  }, [searchText, page, dispatch, getSearchProvidersPagination, providerIds]);

  const clearInput = useCallback(() => {
    setSearchText('');
  }, [setSearchText]);

  const renderContent = useCallback(() => {
    if (!searchProviders.length) {
      return (
        <EmptyList>
          <FollowKeyboardElement maxOffset={70}>
            <InfoWrapper>
              <InfoScreen title={title} text={text} icon={EIconsNames.noProducts} width={108} height={127} />
            </InfoWrapper>
          </FollowKeyboardElement>
        </EmptyList>
      );
    }

    if (searchProviders.length !== 0) {
      return (
        <Content>
          <FoundProvidersList
            providers={searchProviders}
            nextPage={nextPage}
            page={page}
            totalPages={totalPages}
            searchText={searchText}
            userCoordinates={userCoordinates}
          />
        </Content>
      );
    }
  }, [searchProviders, nextPage, navigation, page, searchText, userCoordinates, totalPages, isLoading, text, title]);

  return (
    <>
      <StatusBar barStyle="light-content" animated />

      <Head style={{ paddingTop: insets.top || 15 }}>
        <SearchWrapper>
          <SearchInput
            searchText={searchText}
            onChange={onChangeHandler}
            placeholder={t('Search for shops or products')}
            onClearPress={clearInput}
            hideBackButton
          />
        </SearchWrapper>
      </Head>
      <ContentWrapper
        onStartShouldSetResponder={() => {
          Keyboard.dismiss();
          return false;
        }}>
        {renderContent()}
      </ContentWrapper>
    </>
  );
};

const SearchWrapper = styled(View)`
  position: relative;
  flex-direction: row;
  flex: 1;
`;

const Head = styled(View)`
  background-color: ${COLORS.charcoal};
  padding: 0 16px 16px 16px;
  align-items: center;
  flex-direction: row;
  justify-content: center;
`;

const Content = styled(View)`
  flex: 1;
`;

const ContentWrapper = styled(View)`
  flex: 1;
`;

const EmptyList = styled(View)`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;

const InfoWrapper = styled(View)`
  height: ${isIOS ? hp(70) : hp(65)};
  z-index: 1;
  padding-top: ${isIOS ? hp(25) : hp(10)};
  width: 100%;
  align-items: center;
`;
