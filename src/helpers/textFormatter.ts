export const formatterRedactorContent = (content?: string) => {
  return content ? content.replace(/<p><\/p>/gi, '') : '';
};
