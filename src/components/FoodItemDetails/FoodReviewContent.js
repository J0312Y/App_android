import React, { Component } from 'react'
import { Text, View } from 'react-native'
import RatingList from './RatingList'
import GiveRating from './GiveRating'

export default class FoodReviewContent extends Component {
    render() {
        return (
            <View style={{paddingBottom:30, marginTop:15}}>
                {
                    this.props.contentData.foodDetails.isgivenreview == 1 && this.props.contentData.foodDetails.isexistreview == 0   ?
                    <GiveRating 
                        stars={this.props.stars} 
                        _submitReview ={()=> this.props._submitReview()}
                        isReviewBtn = {this.props.isReviewBtn}
                        changeReview ={ val =>this.props.changeReview(val)}
                        onpressStar = {val => this.props.onpressStar(val)}
                        review={this.props.review} />
                    :
                    null
                }
                <RatingList ratingList={this.props.ratingList} productId ={ this.props.contentData.ProductsID } contentData={this.props.contentData} />
            </View>
        )
    }
}
