import { createRef, RefObject } from 'react';
import { NavigationContainerRef } from '@react-navigation/core';

export const navigationRef: RefObject<NavigationContainerRef> = createRef();

export const navigate = <T extends object>(name: string, params?: T) => {
  navigationRef.current && navigationRef.current.navigate(name, params);
};
