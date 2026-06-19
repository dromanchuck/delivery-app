type FontFamily = 'Alegreya' | 'AlegreyaSans' | 'WorkSans';
type FontWeight = 'Regular' | 'Medium' | 'Bold';

const weightMap: { [key: number]: FontWeight } = {
  400: 'Regular',
  500: 'Medium',
  700: 'Bold',
};

export const getFontFamily = (fontFamily: FontFamily, weight?: number) => {
  const defaultWeight = weight || 500;

  if (fontFamily === 'Alegreya') {
    return 'Alegreya-Italic';
  }

  if (fontFamily === 'AlegreyaSans') {
    return `AlegreyaSans-${weightMap[defaultWeight]}`;
  }

  if (fontFamily === 'WorkSans') {
    return 'WorkSans-Bold';
  }

  return `AlegreyaSans-Medium`;
};
