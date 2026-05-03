import React, { Component } from 'react'
import { Text, View, Dimensions } from 'react-native'
import { connect } from 'react-redux'
import styles from '../StyleSheet'

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

class CustomCartItemLength extends Component {
    render() {
        if(this.props.cart.cartdata.length == 0){
            return null
        }else{
            return (
                <View style={this.props.header_page ? styles.headerPageCart : styles.nonHeaderPage }>
                {
                    (this.props.cart.cartdata.length > 0 && this.props.cart.cartdata.length < 10) ?
                    <Text style={{color:'#fff',}}>{this.props.cart.cartdata.length}</Text>
                    :
                    this.props.cart.cartdata.length > 9 ?
                    <Text style={{color:'#fff',fontSize:width<390?8:13,}}>9+</Text>
                    :
                    null
                }
                </View>
            )
        }
    }
}


const mapStateToProps = state => {
    return {
        cart      : state.cart,
    }
}

export default connect(mapStateToProps)(CustomCartItemLength)