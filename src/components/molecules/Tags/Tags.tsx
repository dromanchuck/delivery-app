import React from 'react';
import styled from 'styled-components';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Tag, EIconsNames, Icon } from 'atoms';
import { parseTime } from 'helpers';
import { getFontFamily } from 'services/FontService';
import { IDistance } from 'core/types';
import { COLORS } from 'core/constants';

export enum TagsModes {
  small = 'small',
  big = 'big',
}

export enum ColorModes {
  light = 'light',
  middle = 'middle',
  dark = 'dark',
}

interface IProps {
  score?: number;
  scoreCounter?: number;
  likes?: number;
  preparationTime?: string;
  distance?: IDistance;
  mode?: TagsModes;
  colorMode?: ColorModes;
  tagItemStyle?: StyleProp<ViewStyle>;
  isDarkLike?: boolean;
  style?: StyleProp<ViewStyle>;
  isFavorite?: boolean;
}

function getTagTextStyle(colorMode: ColorModes) {
  switch (colorMode) {
    case ColorModes.dark: {
      return COLORS.charcoal;
    }
    case ColorModes.middle: {
      return COLORS.charcoalLight;
    }
    case ColorModes.light: {
      return COLORS.eggWhite;
    }
    default:
      COLORS.charcoal;
  }
}

function getTagIconName(colorMode: ColorModes, isFavorite: boolean = false) {
  switch (colorMode) {
    case ColorModes.dark: {
      return {
        like: isFavorite ? EIconsNames.likeRed : EIconsNames.likeDark,
        locationPin: EIconsNames.locationPinDark,
        timer: EIconsNames.timerDark,
      };
    }
    case ColorModes.middle: {
      return {
        like: isFavorite ? EIconsNames.likeRed : EIconsNames.likeGray,
        locationPin: EIconsNames.locationPinWhite,
        timer: EIconsNames.timer,
      };
    }
    case ColorModes.light: {
      return { like: EIconsNames.likeWhite, locationPin: EIconsNames.locationPinWhite, timer: EIconsNames.timerWhite };
    }

    default:
      return { like: EIconsNames.likeGray, locationPin: EIconsNames.locationPinWhite, timer: EIconsNames.timer };
  }
}

export const Tags = ({
  score,
  scoreCounter,
  likes,
  preparationTime,
  distance,
  mode = TagsModes.small,
  colorMode = ColorModes.light,
  tagItemStyle,
  isDarkLike,
  style,
  isFavorite,
}: IProps) => {
  const { t } = useTranslation('common');
  const hasPropScore = score !== undefined && score !== 0;
  const hasPropLikes = Boolean(likes !== undefined);
  const hasPropScoreCounter = Boolean(scoreCounter !== undefined);
  const hasPropPreparationTime = Boolean(preparationTime !== undefined);
  const hasPropDistance = Boolean(distance !== undefined && distance !== null);
  const scoreText = hasPropScoreCounter ? `${score?.toFixed(1)} (${scoreCounter})` : score?.toFixed(1);

  const textStyle = { color: getTagTextStyle(colorMode) };
  const tags = getTagIconName(colorMode, isFavorite);

  return mode === TagsModes.small ? (
    <TagsWrapper style={style}>
      {hasPropScore && (
        <Tag
          text={scoreText as string}
          iconSize={[16, 13]}
          icon={EIconsNames.starFilled}
          textStyle={[textStyle, styles.rateText]}
          style={tagItemStyle}
        />
      )}
      {hasPropLikes && (
        <Tag
          text={`${likes}`}
          iconSize={[12, 11]}
          icon={tags.like}
          textStyle={[textStyle, styles.likesText]}
          style={tagItemStyle}
        />
      )}
      {hasPropPreparationTime && (
        <Tag
          text={`${String(parseTime(preparationTime as string))} ${t('min')}`}
          iconSize={[12, 11]}
          icon={tags.timer}
          textStyle={textStyle}
          style={tagItemStyle}
        />
      )}
      {distance && (
        <Tag
          text={`${distance.value} ${t(distance.unit)}`}
          iconSize={[12, 11]}
          icon={tags.locationPin}
          textStyle={textStyle}
          style={tagItemStyle}
        />
      )}
    </TagsWrapper>
  ) : (
    <Row style={style}>
      {hasPropScore && (
        <Box>
          <BoxText>
            <Img name={EIconsNames.starFilled} width={12} height={11} />
            <ProviderInfoText style={textStyle}>{scoreText}</ProviderInfoText>
          </BoxText>
        </Box>
      )}
      {hasPropLikes && (
        <Likes>
          <BoxText>
            <Img name={isDarkLike ? EIconsNames.likeDark : tags.like} width={12} height={11} />
            <ProviderInfoText style={textStyle}>{likes}</ProviderInfoText>
          </BoxText>
        </Likes>
      )}
      {hasPropPreparationTime && (
        <PreparationTime>
          <BoxText>
            <Img name={tags.timer} width={11} height={11} />
            <ProviderInfoText style={textStyle}>{`${String(parseTime(preparationTime as string))} ${t(
              'min',
            )}`}</ProviderInfoText>
          </BoxText>
        </PreparationTime>
      )}
      {hasPropDistance && (
        <Distance>
          <BoxText>
            <Img name={tags.locationPin} width={12} height={11} />
            <ProviderInfoText style={textStyle}>{`${distance.value} ${t(distance.unit)}`}</ProviderInfoText>
          </BoxText>
        </Distance>
      )}
    </Row>
  );
};

const TagsWrapper = styled(View)`
  display: flex;
  flex-direction: row;
  margin: 5px 0;
`;

const Row = styled(View)`
  flex-direction: row;
  width: 100%;
  padding: 16px 16px 0;
`;

const Box = styled(View)`
  width: 26%;
  flex-direction: row;
`;

const Likes = styled(Box)`
  justify-content: space-around;
  margin-left: -6%;
`;

const BoxText = styled(View)`
  flex-direction: row;
  align-items: center;
`;

const Img = styled(Icon)``;

const ProviderInfoText = styled(Text)`
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  font-weight: 500;
  margin-left: 6px;
  font-size: 16px;
  line-height: 20px;
`;

const PreparationTime = styled(Box)`
  justify-content: space-around;
  margin-left: 0;
`;

const Distance = styled(Box)`
  justify-content: flex-end;
`;

const styles = {
  likesText: {
    paddingLeft: 7,
  },
  rateText: {
    paddingLeft: 5,
  },
};
