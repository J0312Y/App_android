import React, {Component} from 'react';
import {View, TouchableOpacity, Dimensions, ToastAndroid} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {colorTheme} from '../../__config';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export default class CustomIcon extends Component {
  render() {
    switch (this.props.iconType) {
      case 'font_icon':
        return (
          <View>
            <FontIcon
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'evelicon':
        return (
          <View>
            <EvilIcons
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'ant_design':
        return (
          <View>
            <AntDesign
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'feather':
        return (
          <View>
            <Feather
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'ionicons':
        return (
          <View>
            <Ionicons
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'mat_com':
        return (
          <View>
            <MaterialCommunityIcons
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'mat_icons':
        return (
          <View>
            <MaterialIcons
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      case 'sample':
        return (
          <View>
            <SimpleLineIcons
              name={this.props.iconsName}
              size={this.props.iconSize ? this.props.iconSize : 30}
              color={this.props.colorIcon ? this.props.colorIcon : colorTheme}
            />
          </View>
        );
      default:
        return null;
    }
  }
}
