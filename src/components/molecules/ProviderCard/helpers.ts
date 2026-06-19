export const changePreparationTime = (time: string) => {
  const [_, secondPart] = time.split(':');

  return secondPart.replace(/0/, '').concat(' min');
};
