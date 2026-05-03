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

export const PopupModelNotes = (i, d) => {
  return {
    type: 'POPUP_ADD_EDIT_NOTES',
    payload: i,
    payload1: d,
  };
};

export const PopupModelNotes2 = (i, d) => {
  return {
    type: 'POPUP_ADD_EDIT_NOTES_2',
    payload: i,
    payload1: d,
  };
};

export const onchangeNoteDetails = status => {
  return {
    type: 'CHANGE_NOTE_TEXT_ITEM',
    payload: status,
  };
};

export const toggleAddNotes = status => {
  return {
    type: 'TOGGLE_ADD_NOTES',
    payload: status,
  };
};

export const toggleCartLoader = status => {
  return {
    type: 'TOGGLE_CART_PROCEED_BTN',
    payload: status,
  };
};

export const changeCheckStatus = i => {
  return {
    type: 'CHANGE_CHECKBOX_STATUS',
    payload: i,
  };
};

export const incrementAddonData = newFoodList => {
  return {
    type: 'INCREAMENT_ADDON_CART_ITEM',
    payload: newFoodList,
  };
};

export const incrementAddon = (i, keyIndex, data) => {
  return dispatch => {
    let cartdata = data;
    let q = data[keyIndex].addonsinfo[i];
    let n = data[keyIndex];
    let p = {
      ...q,
      count: parseInt(data[keyIndex].addonsinfo[i].count) + 1,
      total: parseFloat(
        parseFloat(data[keyIndex].addonsinfo[i].addonsprice) *
          (parseInt(data[keyIndex].addonsinfo[i].count) + 1),
      ),
    };
    q = p;
    n.addonsinfo[i] = q;
    cartdata[keyIndex] = n;

    dispatch(incrementAddonData(cartdata));
    AsyncStorage.setItem(
      `${config_app.app_name}-cartData`,
      JSON.stringify(cartdata),
    );
  };
};

export const decrementAddon = (i, keyIndex, data) => {
  return dispatch => {
    let cartdata = data;
    let q = data[keyIndex].addonsinfo[i];
    let n = data[keyIndex];
    let p = {
      ...q,
      count:
        parseInt(data[keyIndex].addonsinfo[i].count) > 0
          ? parseInt(data[keyIndex].addonsinfo[i].count) - 1
          : parseInt(data[keyIndex].addonsinfo[i].count),

      total:
        parseInt(data[keyIndex].addonsinfo[i].count) > 0
          ? parseFloat(
              parseFloat(data[keyIndex].addonsinfo[i].addonsprice) *
                (parseInt(data[keyIndex].addonsinfo[i].count) - 1),
            )
          : parseFloat(
              parseFloat(data[keyIndex].addonsinfo[i].addonsprice) *
                parseInt(data[keyIndex].addonsinfo[i].count),
            ),
    };
    q = p;
    n.addonsinfo[i] = q;
    cartdata[keyIndex] = n;

    dispatch(decrementAddonData(cartdata));
    AsyncStorage.setItem(
      `${config_app.app_name}-cartData`,
      JSON.stringify(cartdata),
    );
  };
};

export const decrementAddonData = newFoodList => {
  return {
    type: 'DECREAMENT_ADDON_CART_ITEM',
    payload: newFoodList,
  };
};

export const removeCartItemAction = item => {
  return {
    type: 'REMOVE_CART_ITEM',
    payload: item,
  };
};

export const removeCartItem = (item, all_cart) => {
  return dispatch => {
    let DeletArr = all_cart;
    let resData = DeletArr.filter(d => d != item);
    if (resData.length != 0) {
      AsyncStorage.setItem(
        `${config_app.app_name}-cartData`,
        JSON.stringify(resData),
      )
        .then(() => {
          dispatch(removeCartItemAction(resData));
        })
        .catch(err => console.log(err));
    } else {
      AsyncStorage.removeItem(`${config_app.app_name}-cartData`)
        .then(() => {
          dispatch(removeCartItemAction(resData));
        })
        .catch(err => console.log(err));
    }
  };
};

export const increamentCartItemData = index => {
  return {
    type: 'INCREAMENT_CART_ITEM',
    payload: index,
  };
};

export const increamentCartItem = (index, data) => {
  return dispatch => {
    dispatch(increamentCartItemData(index));

    let allData = data;

    let oldItem = data[index];
    let newItem = {
      ...oldItem,
      count: parseInt(data[index].count) + 1,
      total: parseFloat(
        parseInt(data[index].price) * (parseInt(data[index].count) + 1),
      ),
    };

    allData[index] = newItem;

    AsyncStorage.setItem(
      `${config_app.app_name}-cartData`,
      JSON.stringify(allData),
    );
  };
};

export const decreamentCartItem = (index, data) => {
  return dispatch => {
    dispatch(decreamentCartItemData(index));

    let allData = data;

    let oldItem = data[index];
    let newItem = {
      ...oldItem,
      count:
        data[index].count > 1
          ? parseInt(data[index].count) - 1
          : parseInt(data[index].count),
      total:
        data[index].count > 1
          ? parseFloat(
              parseInt(data[index].price) * (parseInt(data[index].count) - 1),
            )
          : parseFloat(
              parseInt(data[index].price) * parseInt(data[index].count),
            ),
    };

    allData[index] = newItem;

    AsyncStorage.setItem(
      `${config_app.app_name}-cartData`,
      JSON.stringify(allData),
    );
  };
};

export const decreamentCartItemData = index => {
  return {
    type: 'DECREAMENT_CART_ITEM',
    payload: index,
  };
};

export const setAllCartItem = CartList => {
  return {
    type: 'SET_ALL_CART_ITEM',
    payload: CartList,
  };
};

export const callCartItemData = () => {
  return dispatch => {
    try {
      AsyncStorage.getItem(`${config_app.app_name}-cartData`)
        .then(res => {
          if (res != null) {
            const d = JSON.parse(res);
            dispatch(setAllCartItem(d));
          } else {
            const d = [];
            dispatch(setAllCartItem(d));
          }
        })
        .catch(err => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };
};

export const addNewItemOnCart = item => {
  return {
    type: 'ADD_NEW_CART_ITEM',
    payload: item,
  };
};

export const cartItemAdd = item => {
  return dispatch => {
    const FavArr = [];
    const AddCartItemNew = item;
    FavArr.unshift(AddCartItemNew);
    try {
      AsyncStorage.getItem(`${config_app.app_name}-cartData`)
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
              d.unshift(AddCartItemNew);
              AsyncStorage.setItem(
                `${config_app.app_name}-cartData`,
                JSON.stringify(d),
              )
                .then(() => {})
                .catch(err => console.log(err));

              dispatch(startToastActivity(`Added to Your Item on Cart`, '1'));
              dispatch(addNewItemOnCart(item));
            } else {
              dispatch(
                startToastActivity(`Already Added to Your Item on Cart`, '2'),
              );
            }
          } else {
            AsyncStorage.setItem(
              `${config_app.app_name}-cartData`,
              JSON.stringify(FavArr),
            )
              .then(() => {})
              .catch(err => console.log(err));

            dispatch(startToastActivity(`Added to Your Item on Cart`, '1'));
            dispatch(addNewItemOnCart(item));
          }
        })
        .catch(err => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };
};

export const cartItemAddDetails = (item, Nav) => {
  return dispatch => {
    const FavArr = [];
    FavArr.unshift(item);
    try {
      AsyncStorage.getItem(`${config_app.app_name}-cartData`)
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
                `${config_app.app_name}-cartData`,
                JSON.stringify(d),
              )
                .then(() => {})
                .catch(err => console.log(err));

              dispatch(startToastActivity(`Added to Your Item on Cart`, '1'));
              dispatch(addNewItemOnCart(item));
              setTimeout(() => {
                Nav.goBack();
              }, 1000);
            } else {
              dispatch(
                startToastActivity(`Already Added to Your Item on Cart`, '2'),
              );
            }
          } else {
            AsyncStorage.setItem(
              `${config_app.app_name}-cartData`,
              JSON.stringify(FavArr),
            )
              .then(() => {})
              .catch(err => console.log(err));

            dispatch(startToastActivity(`Added to Your Item on Cart`, '1'));
            dispatch(addNewItemOnCart(item));
            setTimeout(() => {
              Nav.goBack();
            }, 1000);
          }
        })
        .catch(err => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };
};
