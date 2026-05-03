import AsyncStorage from '@react-native-async-storage/async-storage';
import {ToastAndroid, Platform} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../components/__config';
import Toast from 'react-native-simple-toast';
import {setSuccessUserLogin} from './loginActions';
import {startToastActivity} from '../index';

export const loaderActivity = val => {
  return {
    type: 'LOGOUT_LOADER_ACTIVITY',
    payload: val,
  };
};

export const setActiveRoute = val => {
  return {
    type: 'SET_ACTIVE_ROUTE',
    payload: val,
  };
};

export const SHowUserTopInfo = val => {
  return {
    type: 'TOGGLE_USER_INFO_DETAILS',
    payload: val,
  };
};

export const setMenuAfterLoginCheck = (
  menuItem,
  menuRoutePage,
  menuItemIcon,
) => {
  return {
    type: 'SET_MENU_ITEMS_IN_LIST',
    payload: menuItem,
    payload1: menuRoutePage,
    payload2: menuItemIcon,
  };
};

export const setMenuItems = () => {
  return dispatch => {
    AsyncStorage.getItem(`${config_app.app_name}-login-key`).then(res => {
      if (res == null) {
        const menuItem = [
          'MENU',
          'OFFERS',
          'MY CART',
          'RESERVATION',
          'FAVOURITE',
          'LOGIN',
        ];
        const menuRoutePage = [
          'FoodCatagory',
          'MyOffer',
          'MyCart',
          'Reservation',
          'Favourite',
          'SignInSignUp',
        ];
        const menuItemIcon = [
          'restaurant-menu',
          'local-offer',
          'shopping-cart',
          'chair-school',
          'favorite',
          'login',
        ];
        dispatch(setMenuAfterLoginCheck(menuItem, menuRoutePage, menuItemIcon));
        dispatch(SHowUserTopInfo(false));
      } else {
        let p = JSON.parse(res);
        const menuItem = [
          'MENU',
          'OFFERS',
          'MY CART',
          'RESERVATION',
          'RESERVATION LIST',
          'FAVOURITE',
          'ORDER LIST',
          'PROFILE',
          'LOGOUT',
        ];
        const menuRoutePage = [
          'FoodCatagory',
          'MyOffer',
          'MyCart',
          'Reservation',
          'ReservationList',
          'Favourite',
          'OrderList',
          'Membership',
          '',
        ];
        const menuItemIcon = [
          'restaurant-menu',
          'local-offer',
          'shopping-cart',
          'chair-school',
          'view-list',
          'favorite',
          'view-list',
          'person',
          'logout',
        ];
        dispatch(setMenuAfterLoginCheck(menuItem, menuRoutePage, menuItemIcon));
        dispatch(setSuccessUserLogin(p));
        dispatch(SHowUserTopInfo(true));
      }
    });
  };
};
