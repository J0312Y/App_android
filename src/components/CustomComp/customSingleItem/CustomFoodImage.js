import React, {Component} from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import styles from '../../StyleSheet';
import {fontSizes} from '../../__config';

export default class CustomFoodImage extends Component {
  render() {
    // let splitedImg = this.props?.imgData?.split('.');
    // let lastInd = splitedImg?.length;
    // let tagImg = splitedImg[lastInd - 1];
    return (
      <TouchableOpacity
        onPress={() => this.props.onpressImg(this.props.itemData)}>
        <View
          style={[
            this.props.call_page == 'favourite'
              ? styles.latestFoodItemView
              : styles.offerstayElevated,
            {
              padding:
                // !this.props.imgData.includes('assets') ||
                // !this.props.imgData.includes('images')
                //   ? fontSizes.containerSpace * 3.5
                //   :
                0,
            },
          ]}>
          <Image
            style={
              this.props.call_page == 'home'
                ? [
                    styles.TwoRowView,
                    {
                      resizeMode: 'cover',
                    },
                  ]
                : this.props.call_page == 'favourite'
                ? [
                    styles.renImageFav,
                    {
                      resizeMode: 'cover',
                      borderRadius: 0,
                      borderTopLeftRadius: fontSizes.containerSpace / 2,
                      borderBottomLeftRadius: fontSizes.containerSpace / 2,
                      resizeMode: 'cover',
                    },
                  ]
                : [
                    styles.OfferrenImage,
                    {
                      resizeMode: 'cover',
                    },
                  ]
            }
            source={
              // this.props.imgData.includes('assets') ||
              // this.props.imgData.includes('images')
              //   ?
              {uri: this.props.imgData}
              // : require('../../../assets/images/restaurant.png')
            }
          />
        </View>
      </TouchableOpacity>
    );
  }
}

// import React, { Component } from 'react'
// import { Image, Text, View, Animated } from 'react-native'
// import styles from '../../StyleSheet';

// export default class CustomFoodImage extends Component {

//     defaultImgAnimated = new Animated.Value(0);
//     imgAnimated = new Animated.Value(0);

//     defaultImageLoad = () =>{
//         Animated.timing(this.defaultImgAnimated,{
//             toValue:1,
//             useNativeDriver: true
//         }).start()
//     }
//     imageLoad = () =>{
//         Animated.timing(this.imgAnimated,{
//             toValue:1,
//             useNativeDriver: true
//         }).start()
//     }

//     render() {
//         const {defaultSource,imgData,style, ...props} = this.props
//         return (
//             <View>
//                 <Animated.Image
//                 {...props}
//                     source={defaultSource}
//                     style={[styles.customImageStyle,style,{opacity: this.defaultImgAnimated}]}
//                     onLoad={this.defaultImageLoad}
//                     blurRadius={1} />
//                 <Animated.Image
//                 {...props}
//                     source={imgData}
//                     style={[styles.customImageStyle,style,{opacity: this.imgAnimated,position: 'absolute',top:0,left:0,right: 0,bottom:0}]}
//                     onLoad={this.imageLoad}
//                     blurRadius={1} />
//             </View>
//         )
//     }
// }
