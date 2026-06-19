import { Text } from 'react-native';
import styled from 'styled-components';

import { getFontFamily } from 'services/FontService';
import { COLORS } from 'core/constants';

export const SumLabel = styled(Text)`
  line-height: 28px;
  font-size: 18px;
  font-family: ${getFontFamily('AlegreyaSans', 500)};
  color: ${COLORS.eggWhite};
`;
