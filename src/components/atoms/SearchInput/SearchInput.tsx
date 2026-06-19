import React from 'react';
import styled from 'styled-components';
import { View, TextInput } from 'react-native';

import { EIconsNames, Icon } from 'atoms/Icon';
import { getFontFamily } from 'services/FontService';
import { isIOS } from 'services/PlatformService';
import { COLORS } from 'core/constants';
import { TouchableOpacity } from '../TouchableOpacity';

interface IProps {
  searchText: string;
  placeholder: string;
  hideBackButton?: boolean;
  onChange: (text: string) => void;
  onClearPress: () => void;
  onPress?: () => void;
}

export const SearchInput = ({
  searchText,
  placeholder,
  hideBackButton = false,
  onPress,
  onClearPress,
  onChange,
}: IProps) => {
  return (
    <Search>
      {hideBackButton ? (
        <EmptyView />
      ) : (
        <SearchIconWrapper activeOpacity={0.8} onPress={onPress}>
          <Icon name={EIconsNames.back} color={COLORS.eggWhite} width={8} height={14} />
        </SearchIconWrapper>
      )}

      <Input
        autoFocus
        value={searchText}
        onChangeText={onChange}
        placeholder={placeholder}
        selectionColor={COLORS.eggWhite}
        autoCorrect={false}
        placeholderTextColor={COLORS.charcoalLight}
        keyboardType={isIOS ? undefined : 'visible-password'}
      />

      <ClearIcon disabled={!searchText} onPress={onClearPress} activeOpacity={0.8}>
        {searchText ? <Icon name={EIconsNames.clearInput} width={16} height={16} /> : null}
      </ClearIcon>
    </Search>
  );
};

const SearchIconWrapper = styled(TouchableOpacity)`
  justify-content: center;
  align-items: center;
  z-index: 4;
  height: 50px;
  width: 54;
`;

const Search = styled(View)`
  height: 40;
  border: 1px solid ${COLORS.charcoalMedium};
  flex-direction: row;
  align-items: center;
  width: 100%;
  position: relative;
`;

const Input = styled(TextInput)`
  height: 100%;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  flex-grow: 1;
`;

const ClearIcon = styled(TouchableOpacity)`
  width: 34;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

const EmptyView = styled(View)`
  width: 16;
`;
