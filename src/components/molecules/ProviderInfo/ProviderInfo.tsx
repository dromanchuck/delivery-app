import React, { memo, useMemo } from 'react';
import styled from 'styled-components';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { widthPercentageToDP } from 'react-native-responsive-screen';

import { getFontFamily } from 'services/FontService';
import { StatusProviderContainer as StatusProvider, Icon, EIconsNames, ProviderInfoIcon, KeywordLabel } from 'atoms';
import { Tags } from 'molecules/Tags';
import { IRate } from 'core/helpers';
import { IWorkingHoursCurrentInfo, IInfoStopAcceptingOrders } from 'core/types';
import { ICategories, IWorkingHours } from 'core/reducers';
import { TagsModes, ColorModes } from 'molecules/Tags';
import { IDistance } from 'core/types';
import { COLORS } from 'core/constants';
import { ProviderCardTheme } from '../ProviderCard/ProviderCard';

export interface IProviderInfo {
  likes: number;
  preparationTime: string;
  workingHoursCurrentInfo: IWorkingHoursCurrentInfo;
  distance?: IDistance | null;
  time_zone: string;
  isOfflineTerminal: boolean;
  infoStopAcceptingOrders: IInfoStopAcceptingOrders;
  workingHours: IWorkingHours[];
  rating?: IRate;
  keywords?: ICategories[];
  showWorkingHours?: () => void;
  fullKeywords?: boolean;
  mode?: ProviderCardTheme;
  user_rating?: number;
  can_be_rated?: boolean;
  is_active_vessels: boolean;
  providerIconUrl: boolean;
}

export const ProviderInfo = memo(
  ({
    rating,
    likes,
    preparationTime,
    workingHoursCurrentInfo,
    distance,
    time_zone,
    isOfflineTerminal,
    infoStopAcceptingOrders,
    workingHours,
    showWorkingHours,
    keywords,
    fullKeywords = false,
    mode,
    user_rating,
    can_be_rated,
    is_active_vessels,
  }: IProviderInfo) => {
    const label = useMemo(() => keywords?.find(item => item?.type === 'LABEL'), [keywords]);
    const filteredKeyword = useMemo(() => keywords?.filter(item => item?.type != 'LABEL'), [keywords]);

    return (
      <>
        {workingHours && (
          <StatusProvider
            workingHoursCurrentInfo={workingHoursCurrentInfo}
            time_zone={time_zone}
            isOfflineTerminal={isOfflineTerminal}
            infoStopAcceptingOrders={infoStopAcceptingOrders}
            workingHours={workingHours}
            contentContainerStyle={styles.status}>
            {mode === ProviderCardTheme.basic && (
              <ProviderInfoBox onPress={showWorkingHours}>
                <ProviderInfoIcon />
              </ProviderInfoBox>
            )}
            {(mode === ProviderCardTheme.list || mode === ProviderCardTheme.favorites) && is_active_vessels && (
              <IconContainer>
                <Icon name={EIconsNames.juliennePackaging} />
              </IconContainer>
            )}
            {mode === ProviderCardTheme.ratings && !can_be_rated && (
              <>
                {is_active_vessels ? (
                  <IconRatingContainer>
                    <Icon name={EIconsNames.juliennePackaging} />
                  </IconRatingContainer>
                ) : null}
                <Ratings>
                  <Icon name={EIconsNames.starWhite} width={12} height={11} />
                  <RatingsCount>{user_rating}</RatingsCount>
                </Ratings>
              </>
            )}
          </StatusProvider>
        )}

        {(mode === ProviderCardTheme.list || mode === ProviderCardTheme.basic) && (
          <KeywordContainer>
            <Keywords style={!fullKeywords ? styles.keywords : undefined}>
              {filteredKeyword
                ? filteredKeyword.map(({ name, id }: ICategories, index: number) => {
                    const isFirst = index === 0;
                    return (
                      <Keyword key={id}>
                        {!isFirst && <Dot />}
                        <KeywordsText>{name}</KeywordsText>
                      </Keyword>
                    );
                  })
                : null}
            </Keywords>
            <KeywordLabel label={label} />
          </KeywordContainer>
        )}

        {!can_be_rated && (
          <Tags
            score={rating?.score}
            scoreCounter={rating?.score_counter}
            likes={likes}
            preparationTime={preparationTime}
            distance={distance}
            mode={TagsModes.big}
            colorMode={ColorModes.light}
            style={styles.tags}
          />
        )}
      </>
    );
  },
);

const styles = StyleSheet.create({
  text: {
    width: widthPercentageToDP(85) - 120,
  },
  keywords: {
    height: 20,
    overflow: 'hidden',
  },
  rightBlock: {},
  status: {
    height: 57,
    paddingLeft: 16,
    backgroundColor: COLORS.charcoal,
  },
  tags: {
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.charcoalMedium,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: COLORS.charcoal,
    paddingLeft: 16,
    paddingRight: 16,
  },
});

const Keywords = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 2px;
  flex: 1;
  margin-bottom: 16;
  padding-left: 16;
  padding-right: 16;
`;

const KeywordsText = styled(Text)`
  margin-right: 5px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
  font-size: 16px;
  line-height: 20px;
`;

const Dot = styled(View)`
  display: flex;
  align-items: center;
  background: ${COLORS.eggWhite};
  width: 4px;
  height: 4px;
  border-radius: 25px;
  margin-right: 5px;
`;

const ProviderInfoBox = styled(TouchableOpacity)`
  align-self: flex-start;
  position: absolute;
  right: 16;
  top: 11;
  padding: 4px 0;
`;

const IconContainer = styled(View)`
  align-self: flex-start;
  position: absolute;
  right: 16;
  top: 11;
  padding: 4px 0;
`;

const Ratings = styled(View)`
  padding: 4px 10px;
  background: ${COLORS.tabasco};
  flex-direction: row;
  align-items: center;
  position: absolute;
  right: 16;
  top: 15;
`;

const RatingsCount = styled(Text)`
  font-size: 16px;
  line-height: 17px;
  color: ${COLORS.eggWhite};
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  margin-left: 4px;
`;

const Keyword = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const KeywordContainer = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  background: ${COLORS.charcoal};
`;

const IconRatingContainer = styled(View)`
  position: absolute;
  right: 70;
  top: 11;
`;
