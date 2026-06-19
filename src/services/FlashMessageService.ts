import { showMessage } from 'react-native-messages';

import { TypesOfMessages } from 'core/types';

interface IMessage {
  text: string;
  title?: string | null;
  duration?: number;
}

const defaultConfig = {
  slideAnimationOffset: 100,
  showAnimationDuration: 600,
  hideAnimationDuration: 600,
};

class FlashMessageService {
  showSuccessMessage({ text, title = '', duration = 3000 }: IMessage) {
    showMessage(
      {
        text,
        title,
        type: TypesOfMessages.success,
      },
      {
        duration,
        ...defaultConfig,
      },
    );
  }

  showErrorMessage({ text, title = '', duration = 3000 }: IMessage) {
    showMessage(
      {
        text,
        title,
        type: TypesOfMessages.error,
      },
      {
        duration,
        ...defaultConfig,
      },
    );
  }
}

export const flashMessageService = new FlashMessageService();
