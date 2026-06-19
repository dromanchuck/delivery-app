import { EIconsNames } from 'atoms';
import { SCREEN_WIDTH } from 'services/PlatformService';

const ratio = 274 / 375;
const width = SCREEN_WIDTH;
const height = SCREEN_WIDTH * ratio;
const layerWidthRatio = 147 / 375;
const layerHeightRatio = 179 / 274;

const layer2WidthRatio = 134 / 375;
const layer2HeightRatio = 100 / 274;
const layer2LeftRation = 80 / 375;

const layer3WidthRatio = 202 / 375;
const layer3HeightRatio = 159 / 274;
const layer3LeftRation = 173 / 375;

const layer4WidthRatio = 122 / 375;
const layer4HeightRatio = 160 / 274;
const layer4LeftRation = 253 / 375;

const circleBottomOffsetRation = 104 / 274;

const scale = Math.min(SCREEN_WIDTH / 375, 1);

const layers = [
  {
    height: height * layerHeightRatio,
    width: SCREEN_WIDTH * layerWidthRatio,
    icon: EIconsNames.ecoGameLayer1,
  },
  {
    height: height * layer2HeightRatio,
    width: SCREEN_WIDTH * layer2WidthRatio,
    icon: EIconsNames.ecoGameLayer2,
    left: layer2LeftRation * SCREEN_WIDTH,
  },
  {
    height: height * layer3HeightRatio,
    width: SCREEN_WIDTH * layer3WidthRatio,
    icon: EIconsNames.ecoGameLayer3,
    left: layer3LeftRation * SCREEN_WIDTH,
  },
  {
    height: height * layer4HeightRatio,
    width: SCREEN_WIDTH * layer4WidthRatio,
    icon: EIconsNames.ecoGameLayer4,
    left: layer4LeftRation * SCREEN_WIDTH,
  },
];

export { width, scale, height, circleBottomOffsetRation, layers, ratio };
