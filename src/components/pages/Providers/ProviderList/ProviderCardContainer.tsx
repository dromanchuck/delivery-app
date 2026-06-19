import React, { memo, useCallback, useContext, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { ProviderCard } from 'molecules';
import { addToProviderFavorites } from 'core';
import { hapticFeedbackService } from 'services/HapticFeedbackService';
import { IProvider } from 'core/reducers/ProvidersReducer';
import { selectIsGuest, selectProvidersByCategory } from 'core/selectors';
import { ProviderListContext } from './ProviderList';
import { ProviderCardTheme } from 'molecules/ProviderCard/ProviderCard';

interface IProps {
  id: number;
}

export const ProviderCardContainer = memo(
  ({ id }: IProps) => {
    const categoryName = useContext(ProviderListContext);
    const providers: IProvider[] = useSelector(selectProvidersByCategory(categoryName)).providers;

    const provider = useMemo(() => providers?.find((item: IProvider) => item.id === id), [providers, id]);
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const isGuest = useSelector(selectIsGuest);

    const onPressFavorite = useCallback(() => {
      hapticFeedbackService.notificationSuccess();

      if (provider) {
        const { favorite } = provider;

        dispatch(addToProviderFavorites({ id, favorite, categoryName }));
      }
    }, [dispatch, provider, categoryName, id]);

    const onPressHandler = useCallback(() => {
      navigation.navigate('Provider', provider);
    }, [navigation, provider]);

    return (
      <ProviderCard
        {...provider}
        addToFavorites={onPressFavorite}
        isGuest={isGuest}
        onPress={onPressHandler}
        mode={ProviderCardTheme.list}
      />
    );
  },
  () => true,
);
