import { useState } from 'react';
import { Keyboard } from 'react-native';

const getCreditCard = (cardNumber: number) => {
  return cardNumber
    .toString()
    .replace(/(.{4})/g, '$1 ')
    .trim();
};

export const useCardForm = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [date, setDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const setCardNumberHandler = (cardNumberStr: string) => {
    const currentNumber = Number(cardNumberStr.replace(/ /g, ''));

    if (currentNumber === 0) {
      setCardNumber('');
      return;
    }

    if (cardNumberStr.length < cardNumber.length) {
      setCardNumber(cardNumberStr);
      return;
    }

    if (!isNaN(currentNumber) && cardNumberStr.length < 20) {
      setCardNumber(getCreditCard(currentNumber));
      return;
    }
  };

  const setDateHandler = (currentDate: string) => {
    setDate(currentDate);
  };

  const setCvvHandler = (cvv: string) => {
    if (!cvv) {
      setCvv('');
    }

    if (/^\d+$/.test(cvv) && cvv.length < 4) {
      setCvv(cvv);
    }
  };

  const setNameHandler = (name: string) => {
    setName(name);
  };

  const resetForm = () => {
    setCardNumber('');
    setDate('');
    setCvv('');
    setName('');
    setIsLoading(false);

    requestAnimationFrame(() => Keyboard.dismiss());
  };

  return {
    cardNumber,
    date,
    cvv,
    name,
    isLoading,
    setIsLoading,
    resetForm,
    setNameHandler,
    setCvvHandler,
    setDateHandler,
    setCardNumberHandler,
  };
};
