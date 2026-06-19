export const getSearchListData = (listData, searchText) =>
  Boolean(searchText.length)
    ? listData?.filter(({ name }: any) => name.toLowerCase().indexOf(searchText.toLowerCase()) !== -1)
    : listData;
