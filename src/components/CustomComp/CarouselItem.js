import React, { Component } from 'react'
import { FlatList, Text, View, Dimensions, Image, Animated, TouchableOpacity, TouchableWithoutFeedback} from 'react-native'
import {fontFamilies,themeColor, width} from '../__config'
const regex = /(<([^>]+)>)/ig;

const wt = Dimensions.get("window").width
const ht = Dimensions.get("window").height

const DOT_WIDTH = wt * .02

let flatList1

const scrollX = new Animated.Value(0)

export default class CarouselItem extends Component {
    state = {
        currentItem : 0,
        scrollValue : 0,
    }

    componentDidMount = () =>{
        this.infinitScroll()
    }

    infinitScroll = ()=>{
        let datalength = this.props.data.length
        let scrollValue = this.state.scrollValue, scrolled = this.state.currentItem; 
        let {item_width, delay} = this.props

        setInterval(() => {
            scrolled++
            if(scrolled < (datalength) ){
                this.setState({
                    scrollValue : scrollValue + item_width,
                    currentItem : scrolled
                })
                scrollValue  = scrollValue + item_width
            }else{
                this.setState({
                    scrollValue : 0,
                    currentItem : 0
                })
                scrollValue = 0
                scrolled = 0
            }
            
            if(this.flatList1){
                this.flatList1.scrollToOffset({ animated: true, offset: scrollValue})
            }
        }, delay)
    }

    render() {
        if(this.props.data.length == 0){
            return null
        }else{
            let {bgColor,paddingContainer,item_border,item_width,item_height,dot_margin,outputScaleY,outputOpacity,spacer,item_font,justifyText,alignText} = this.props
            return (
                <View style={{backgroundColor: bgColor == null ? null : bgColor,paddingVertical:paddingContainer}}>
                    <View>
                        <Animated.FlatList
                            ref = {(flatList1)=>{this.flatList1 = flatList1}}
                            horizontal
                            snapToInterval={(item_width)}
                            decelerationRate={0}
                            bounces={false}
                            onScroll={
                                Animated.event(
                                    [{nativeEvent : { contentOffset :{x : scrollX}}}],
                                    {useNativeDriver : true}
                                )
                            }
                            showsHorizontalScrollIndicator={false}
                            scrollEventThrottle={16}
                            keyExtractor = {(item,index) => `${index}-slideItem`}
                            data={this.props.data}
                            renderItem={(item) => {

                                const inputRange = [
                                    (item.index - 2) * item_width,
                                    (item.index -1) * item_width,
                                    (item.index) * item_width,
                                ]
                                const scaleY = scrollX.interpolate({
                                    inputRange,
                                    outputRange : outputScaleY
                                })
                                const opacity = scrollX.interpolate({
                                    inputRange,
                                    outputRange : outputOpacity
                                })

                                return (
                                    <Animated.View key={item.item.title} style={{height:item_height, width:item_width, justifyContent:'center', paddingHorizontal:20}}>
                                        <Image style={{width : item_width, height: item_height, resizeMode:'cover', position:'absolute',top:0, left:0, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius:item_border}} source={{uri : item.item.sliderimage}} />
                                        <View style={{position: 'absolute',backgroundColor:'rgba(0,0,0,0.4)', top:0, left:0, width:item_width,height:item_height, borderRadius:item_border,justifyContent:justifyText, alignItems:alignText,paddingRight:10}}>
                                            <View>
                                                <Text style={{color:'#FFF', fontSize:item_font,textTransform:'capitalize',fontFamily: fontFamilies.headingFont,textAlign:'center'}}>
                                                    {item.item.title.replace(regex, '')}
                                                </Text>
                                                <Text style={{color:'#FFF', fontSize:item_font * .7,textTransform:'capitalize',fontFamily: fontFamilies.headingFont, textAlign:'center'}}>
                                                {item.item.subtitle.replace(regex, '')}
                                                </Text>
                                            </View>
                                        </View>
                                    </Animated.View>
                                )
                                }} />
                    </View>

                    <View style={{alignItems:'center', marginTop:dot_margin, position:'absolute', bottom:15,width:'100%', alignItems:'center'}}>
                        <FlatList
                            horizontal
                            snapToInterval={(item_width)}
                            decelerationRate={0}
                            bounces={false}
                            keyExtractor = {(item,index) => `${index}-pagination`}
                            showsHorizontalScrollIndicator={false}
                            scrollEventThrottle={16}
                            renderItem={(item) => {
                                if(item.item.title){
                                    return (
                                        <View style={{height:(DOT_WIDTH), width: (item.index) == this.state.currentItem ? (DOT_WIDTH * 1.6) : DOT_WIDTH, borderRadius : (DOT_WIDTH/2), backgroundColor: (item.index) == this.state.currentItem ? themeColor.primary : themeColor.app_bg,marginHorizontal:3}} />
                                    )
                                }
                            }}
                            data={this.props.data}
                            />
                    </View>
                </View>
            )
        }
    }
}