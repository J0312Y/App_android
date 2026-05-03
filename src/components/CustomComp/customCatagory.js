import React, {Component} from 'react';
import {
  Text,
  View,
  FlatList,
  TouchableWithoutFeedback,
  Image,
  Dimensions,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import styles from '../StyleSheet';
import {
  config_app,
  width,
  height,
  fontFamilies,
  themeColor,
  fontSizes,
} from '../__config';
import CustomFoodText from './customSingleItem/CustomFoodText';

const CATAGORY_IMAGE_SIZE = width * 0.32;
export default class CustomCatagory extends Component {
  renderItem = ({item, index}) => {
    const data = item;
    let splitData = data.categoryimage.split('.');
    let lastItem = splitData[splitData.length - 1];
    return (
      <TouchableOpacity onPress={() => this.props.onPressCat(data.CategoryID)}>
        <View
          style={[
            {
              marginLeft:
                index == 0
                  ? fontSizes.containerSpace
                  : fontSizes.containerSpace / 2,
              marginRight:
                index == this.props.dataCatagory.length - 1
                  ? fontSizes.containerSpace
                  : fontSizes.containerSpace / 2,
              backgroundColor: themeColor.white,
              borderRadius: fontSizes.containerSpace / 3,
            },
          ]}>
          <View>
            <View>
              <Image
                source={{
                  uri: data.categoryimage,
                }}
                style={{
                  width: CATAGORY_IMAGE_SIZE,
                  height: CATAGORY_IMAGE_SIZE * 0.7,
                  resizeMode:
                    lastItem == 'png' || lastItem == 'PNG'
                      ? 'contain'
                      : 'cover',
                  borderRadius: fontSizes.containerSpace / 2,
                }}
              />
            </View>
            <View
              style={[
                styles.catagoryTextContainer,
                {
                  backgroundColor:
                    this.props.activeRoute == data.CategoryID
                      ? themeColor.primary
                      : 'rgba(0,0,0,.4)',
                },
              ]}>
              <CustomFoodText
                heading={false}
                headingPress={false}
                lineAnable={true}
                maxLine={2}
                itemData={null}
                textStyle={[
                  styles.catagoryTextStyle,
                  {
                    fontSize: fontSizes.bodySize * 0.8,
                    fontFamily: fontFamilies.subHeadingFont,
                    lineHeight: fontSizes.bodySize * 0.8 * 1.28,
                    fontWeight: 'bold',
                  },
                ]}
                textData={data.Name}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  render() {
    return (
      <View style={styles.containerVerticalSpaces}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          // snapToInterval={(width * 0.32) + (fontSizes.containerSpace) }
          data={this.props.dataCatagory}
          renderItem={item => this.renderItem(item)}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    );
  }
}
