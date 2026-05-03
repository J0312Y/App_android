import React, { Component } from 'react'
import { Image, Text, View } from 'react-native'
import CustomHeader from '../CustomComp/customHeader'
import {width,height} from '../__config'
import {setActiveRoute} from '../../redux'
import { connect } from 'react-redux'
import styles from '../StyleSheet'

class SuccessReservation extends Component {
    render() {
        return (
            <>
            <View style={styles.statusBarStyle} />
            <View style={[styles.marginTopForiOS,{flex:1}]}>
                <View style={{position:'absolute', top:0, left:0, zIndex:100, width}}>
                    <CustomHeader
                        leftShow      = {true}
                        leftIcon      = 'arrowleft'
                        leftPress     = {() => {
                            this.props.setActiveRoute('MENU')
                            this.props.navigation.navigate('FoodCatagory')
                        }}
                        middleShow    = {false}
                        middleText    = {'Reservation'}
                        rightOneShow  = {false}
                        rightOneIcon  = 'search'
                        rightOnePress = {()=> this.props.toggleSearch(true)}
                        rightTwoShow  = {false}
                        rightTwoIcon  = 'cart'
                        bgColor       = 'rgba(0,0,0,0)'
                        rightTwoPress = {()=> {
                            this.props.navigation.navigate('MyCart')
                        }} />
                </View>

                <Image
                    source={require('../../assets/images/reserve.jpg')}
                    style={{width , height, resizeMode:'cover'}} />
            </View>
            </>
        )
    }
}

const mapDispatchToProps = dispatch => {
    return {
        setActiveRoute               : i               => dispatch(setActiveRoute(i)),
    }
}


export default connect(null, mapDispatchToProps)(SuccessReservation)