import { NavigatorScreenParams } from '@react-navigation/native';

export type RootTabParamList = {
  Products: undefined;
  Favorites: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<RootTabParamList>;
  ProductDetails: {
    productId: number;
  };
};