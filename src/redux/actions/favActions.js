import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../../components/__config';
import {startToastActivity} from '../index';

export const foodPageIncFav = index => {
  return {
    type: 'FOODMAIN_PAGE_INC_FAV',
    payload: index,
  };
};

export const foodPageDecFav = index => {
  return {
    type: 'FOODMAIN_PAGE_DEC_FAV',
    payload: index,
  };
};
export const removefavItem = newFavList => {
  return {
    type: 'SET_NEW_FILTERED_FAV_LIST',
    payload: newFavList,
  };
};

export const setFavRefresh = status => {
  return {
    type: 'SET_FAV_REFRESH',
    payload: status,
  };
};

export const trashItem = (favList, item) => {
  return dispatch => {
    let DeletArr = favList;
    let resData = DeletArr.filter(d => d != item);
    if (resData.length != 0) {
      AsyncStorage.setItem(
        `${config_app.app_name}-favItem`,
        JSON.stringify(resData),
      )
        .then(() => {})
        .catch(err => console.log(err));
    } else {
      AsyncStorage.removeItem(`${config_app.app_name}-favItem`)
        .then(() => {})
        .catch(err => console.log(err));
    }
    dispatch(removefavItem(resData));
  };
};

export const setAllFav = FavList => {
  return {
    type: 'SET_FAV_LIST_ITEM',
    payload: FavList,
  };
};

export const callAllFavItems = () => {
  return dispatch => {
    try {
      AsyncStorage.getItem(`${config_app.app_name}-favItem`)
        .then(res => {
          if (res != null) {
            const d = JSON.parse(res);
            dispatch(setAllFav(d));
          } else {
            const d = [];
            dispatch(setAllFav(d));
          }
        })
        .catch(err => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };
};

export const addedSingleFavItem = item => {
  return {
    type: 'SINGLE_FAV_ITEM_ADDED',
    payload: item,
  };
};

export const addFavSingleItem = item => {
  return dispatch => {
    const FavArr = [];
    FavArr.unshift(item);
    try {
      AsyncStorage.getItem(`${config_app.app_name}-favItem`)
        .then(res => {
          if (res != null) {
            const d = JSON.parse(res);
            let l = d;
            let k = l.filter(
              itemS =>
                itemS.ProductsID == item.ProductsID &&
                itemS.variantid == item.variantid,
            );
            if (k.length == 0) {
              d.unshift(item);
              AsyncStorage.setItem(
                `${config_app.app_name}-favItem`,
                JSON.stringify(d),
              )
                .then(() => {})
                .catch(err => console.log(err));

              dispatch(startToastActivity(`Added to Your Favourite`, '1'));
              dispatch(addedSingleFavItem(item));
            } else {
              dispatch(
                startToastActivity(`Already Added to Your Favourite`, '2'),
              );
            }
          } else {
            AsyncStorage.setItem(
              `${config_app.app_name}-favItem`,
              JSON.stringify(FavArr),
            )
              .then(() => {})
              .catch(err => console.log(err));

            dispatch(startToastActivity(`Added to Your Favourite`, '1'));
            dispatch(addedSingleFavItem(item));
          }
        })
        .catch(err => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };
};
