import React, {Component} from 'react';
import {Text, View, Image, Dimensions, Platform} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {priceFontBold} from '../__config';
import {setActiveRoute} from '../../redux';
import {connect} from 'react-redux';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

class OrederSuccess extends Component {
  componentDidMount = () => {
    setTimeout(() => {
      this.props.setActiveRoute('MENU');
      this.props.navigation.navigate('FoodCatagory');
    }, 1000);
  };

  render() {
    return (
      <View>
        <Image
          style={{width: '100%', height: '100%', resizeMode: 'cover'}}
          source={require('../../assets/images/splash.jpg')}
        />
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image
            style={{width: 120, height: 120, resizeMode: 'contain'}}
            source={require('../../assets/images/tick.png')}
          />
          <Text
            style={{
              textAlign: 'center',
              fontFamily: priceFontBold,
              fontSize: 30,
            }}>
            Order Placed
          </Text>
        </View>
        <View style={{position: 'absolute', width: '100%', height: '100%'}}>
          <View
            style={{
              paddingRight: 10,
              height: 70,
              justifyContent: 'center',
              marginTop: Platform.OS == 'ios' ? 40 : 0,
            }}>
            <AntDesign
              style={{paddingHorizontal: width < 390 ? 12 : 15, color: '#000'}}
              onPress={() => {
                this.props.setActiveRoute('MENU');
                this.props.navigation.navigate('FoodCatagory');
              }}
              name="arrowleft"
              size={width < 390 ? 25 : 30}
            />
          </View>
        </View>
      </View>
    );
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setActiveRoute: route => dispatch(setActiveRoute(route)),
  };
};

export default connect(null, mapDispatchToProps)(OrederSuccess);
