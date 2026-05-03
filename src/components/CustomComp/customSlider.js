import React, { Component } from 'react'
import { View, Dimensions } from 'react-native'
import { fontSizes, width } from '../__config'
import CarouselItem from './CarouselItem'

export default class CustomSlider extends Component {
  
    render() {
      return (
        <View style={{flex:1}}>
            <CarouselItem
                data={this.props.dataSlider}
                bgColor={null}
                paddingContainer={0}
                item_width={(width)}
                item_border={0}
                outputScaleY={[1, 1, 1]}
                outputOpacity={[1, 1, 1]}
                dot_margin={-25}
                spacer={61}
                delay={3500}
                item_font={fontSizes.headingSize}
                justifyText={'center'}
                alignText={'center'}
                item_height={((width * 0.68) * .90)} />
        </View>
      )
    }
  }