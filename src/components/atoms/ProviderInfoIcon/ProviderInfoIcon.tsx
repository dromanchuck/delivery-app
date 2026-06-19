import React, { memo } from 'react';
import { ViewProps, StyleProp } from 'react-native';
import { Svg, Path } from 'react-native-svg';

interface IProps {
  style?: StyleProp<ViewProps>;
}

export const ProviderInfoIcon = memo(({ style }: IProps) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 20 20" fill="none" style={style}>
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M10 18.1818C14.7697 18.1818 18.1818 14.7697 18.1818 10C18.1818 5.23027 14.7697 1.81818 10 1.81818C5.23027 1.81818 1.81818 5.23027 1.81818 10C1.81818 14.7697 5.23027 18.1818 10 18.1818ZM10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20Z"
        fill="#868686"
        fill-opacity="0.64"
      />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8.89062 5.55557C8.89062 4.94192 9.38809 4.44446 10.0017 4.44446C10.6154 4.44446 11.1128 4.94192 11.1128 5.55557C11.1128 6.16922 10.6154 6.66668 10.0017 6.66668C9.38809 6.66668 8.89062 6.16922 8.89062 5.55557Z"
        fill="#868686"
        fill-opacity="0.64"
      />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M12.2218 14.4444H7.77734V13.4921H8.88845V8.73015H7.77734V7.77777H11.1107V13.4921H12.2218V14.4444Z"
        fill="#868686"
        fill-opacity="0.64"
      />
    </Svg>
  );
});
