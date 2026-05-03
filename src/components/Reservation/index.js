import React, {Component} from 'react';
import {
  Text,
  View,
  Dimensions,
  ScrollView,
  RefreshControl,
  Platform,
  ToastAndroid,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import styles from '../StyleSheet';
import CustomHeader from '../CustomComp/customHeader';
import CustomFoodText from '../CustomComp/customSingleItem/CustomFoodText';
import CustomReserveBox from './CustomReserveBox';
import {connect} from 'react-redux';
import {
  _hideDateTimePicker2,
  _handleTimePicked2,
  incReserverPerson,
  decReserverPerson,
  toggle_datePicker2,
  setDatePickerVal1,
  getTableInfo,
  _TableSelected,
  setPreviousRoute,
  setActiveRoute,
  isVisibleTableSection,
  setUserDetailsToReservation,
  startToastActivity,
} from '../../redux';
import SelectReserveTime from './SelectReserveTime';
import DateTimePicker from '@react-native-community/datetimepicker';
import TableListItem from './TableListItem';

import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import CustomReButton from './CustomReButton';
import CustomToastComp from '../CustomComp/CustomToastComp';

class Reservation extends Component {
  getTabInfoData = data => {
    this.props.getTableInfo(data);
  };
  setTableNumberConfirmation = () => {
    if (this.props.login.userProfile == null) {
      this.props.setPreviousRoute('Reservation');
      this.props.setActiveRoute('LOGIN');
      this.props.navigation.navigate('SignInSignUp');
    } else {
      if (this.props.reserve.selectedTableid == null) {
        this.props.startToastActivity(`Please Select Table`, '2');
      } else {
        this.props.setUserDetailsToReservation(this.props.login.userProfile);
        this.props.navigation.navigate('ConfirmReservation');
        this.props.isVisibleTableSection(false);
      }
    }
  };
  render() {
    return (
      <>
        <View style={styles.statusBarStyle} />
        <View style={[styles.container, styles.marginTopForiOS]}>
          <CustomHeader
            leftShow={true}
            leftIcon="arrowleft"
            leftPress={() => {
              this.props.navigation.goBack();
              this.props.setActiveRoute('MENU');
            }}
            middleShow={true}
            middleText={'Reservation'}
            rightOneShow={false}
            rightOneIcon="search"
            rightOnePress={() => this.props.toggleSearch(true)}
            rightTwoShow={false}
            rightTwoIcon="cart"
            rightTwoPress={() => {
              this.props.navigation.navigate('MyCart');
            }}
          />

          <ScrollView
            style={{
              paddingHorizontal: fontSizes.containerSpace,
              paddingVertical: fontSizes.containerSpace * 2,
            }}
            showsVerticalScrollIndicator={false}>
            <CustomFoodText
              heading={false}
              headingPress={false}
              itemData={null}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                  marginRight: fontSizes.containerSpace,
                },
              ]}
              textData={'How Many Persons'}
            />

            <CustomReserveBox
              decReserverPerson={() => this.props.decReserverPerson()}
              incReserverPerson={() => this.props.incReserverPerson()}
              reservePerson={this.props.reserve.reservePerson}
              bgColor={'#FFF'}
            />

            <CustomFoodText
              heading={false}
              headingPress={false}
              itemData={null}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                  marginRight: fontSizes.containerSpace,
                },
              ]}
              textData={'Choose Time'}
            />

            <SelectReserveTime
              _hideDateTimePicker={val => this.props._hideDateTimePicker2(val)}
              _handleTimePicked={date => this.props._handleTimePicked2(date)}
              leftText={'Select Time'}
              fixer={'time'}
              reserve={this.props.reserve}
            />

            <CustomFoodText
              heading={false}
              headingPress={false}
              itemData={null}
              textStyle={[
                {
                  fontSize: fontSizes.bodySize,
                  color: themeColor.black,
                  fontFamily: fontFamilies.headingFont,
                  marginRight: fontSizes.containerSpace,
                },
              ]}
              textData={'Choose Date'}
            />

            <SelectReserveTime
              _hideDateTimePicker={val => this.props._hideDateTimePicker2(val)}
              _handleTimePicked={date => this.props._handleTimePicked2(date)}
              toggle_datePicker={val => this.props.toggle_datePicker2(val)}
              leftText={'Select Date'}
              fixer={'date'}
              reserve={this.props.reserve}
            />

            <CustomReButton
              btnColor={themeColor.primary}
              btnText={'Search'}
              rightIcon={'arrow-circle-right'}
              _getTable={() => this.getTabInfoData(this.props.reserve)}
              loader={this.props.reserve.isActivityLoading}
            />

            {this.props.reserve.tableinfo.length > 0 &&
            this.props.reserve.isTableVisibility ? (
              <View style={{paddingBottom: 40}}>
                <TableListItem
                  _TableSelected={table => this.props._TableSelected(table)}
                  selectedtable={this.props.reserve.selectedTableid}
                  tableList={this.props.reserve.tableinfo}
                />

                <CustomReButton
                  btnColor={themeColor.primary}
                  btnText={'Confirm'}
                  rightIcon={'arrow-circle-right'}
                  _getTable={() =>
                    this.setTableNumberConfirmation(
                      this.props.reserve.selectedTableid,
                    )
                  }
                  loader={this.props.reserve.isActivityLoading2}
                />
              </View>
            ) : null}
          </ScrollView>
          {this.props.reserve.show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={this.props.reserve.newDate}
              minimumDate={Date.parse(new Date())}
              mode={this.props.reserve.mode}
              display="default"
              onChange={(event, date) =>
                this.props.setDatePickerVal1(event, date)
              }
            />
          )}
          {this.props.toastModal.toastLoader &&
          this.props.toastModal.toastText != '' ? (
            <CustomToastComp
              bgColor={this.props.toastModal.bgColor}
              toastText={this.props.toastModal.toastText}
            />
          ) : null}
        </View>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    theme: state.theme,
    cart: state.cart,
    food: state.food,
    login: state.login,
    reserve: state.reserve,
    toastModal: state.toastModal,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    _handleTimePicked2: time => dispatch(_handleTimePicked2(time)),
    _hideDateTimePicker2: val => dispatch(_hideDateTimePicker2(val)),
    incReserverPerson: () => dispatch(incReserverPerson()),
    decReserverPerson: () => dispatch(decReserverPerson()),
    getTableInfo: val => dispatch(getTableInfo(val)),
    toggle_datePicker2: val => dispatch(toggle_datePicker2(val)),
    _TableSelected: val => dispatch(_TableSelected(val)),
    setActiveRoute: i => dispatch(setActiveRoute(i)),
    setPreviousRoute: i => dispatch(setPreviousRoute(i)),
    isVisibleTableSection: i => dispatch(isVisibleTableSection(i)),
    setDatePickerVal1: (event, date) =>
      dispatch(setDatePickerVal1(event, date)),
    setUserDetailsToReservation: data =>
      dispatch(setUserDetailsToReservation(data)),
    startToastActivity: (value, color) =>
      dispatch(startToastActivity(value, color)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Reservation);
