/**
 * Outputs queried addresses from an input string.
 * @author LMK
 * @updated Oct 2025
 * @Developed_by TSINA Simon Joeldy and SnackeyesD
 */

import {Dimensions} from 'react-native';

export const {width, height} = Dimensions.get('window');

export const config_app = {
  app_name: 'Bonresto',
  base_url: 'https://bonresto.lamuka-tech.com/api/android',
  one_signaiID: 'b5d9f0df-e9be-4b16-a80f-0d4927dac97b',
};

export const fontFamilies = {
  headingFont: 'Roboto-Bold',
  paraFont: 'Roboto-Regular',
  subHeadingFont: 'Roboto-Medium',
  menuFont: 'Roboto-Bold',
  serifRegFont: 'Roboto-Regular',
};

export const themeColor = {
  primary: 'rgba(23, 151, 62, 0.85)',
  primary2: 'rgba(23, 151, 62, 0.85)',
  primaryToast: 'rgba(23, 151, 62, 0.85)',
  primaryToast2: 'rgba(23, 151, 62, 0.75)',

  dangerToast: 'rgba(255,51,51, 0.85)',
  secondary: '#bbe1fa',
  danger: '#ff3333',
  app_bg: '#F1F2F6',
  white: '#FFFFFF',
  black: '#333',

  statusbarColorv11: 'rgba(0,0,0,.9)',
};

export const fontSizes = {
  headingSize: width * 0.055, // 062
  bodySize: width * 0.038, //0.047
  bodyincrease: width * 0.05, //0.047
  smallFOnt: width * 0.036,
  customFonts: width * 0.041,
  iconSize: width * 0.055,
  containerSpace: width * 0.03,
};
