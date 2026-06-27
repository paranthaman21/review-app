// Write your code here
import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {
    activeIndex: 0,
  }

  onNext = () => {
    const {reviewsList} = this.props
    this.setState(prevState => ({
      activeIndex:
        prevState.activeIndex < reviewsList.length - 1
          ? prevState.activeIndex + 1
          : prevState.activeIndex,
    }))
  }

  onPrev = () => {
    this.setState(prevState => ({
      activeIndex:
        prevState.activeIndex > 0
          ? prevState.activeIndex - 1
          : prevState.activeIndex,
    }))
  }

  render() {
    const {reviewsList} = this.props
    const {activeIndex} = this.state
    const {imgUrl, username, companyName, description} = reviewsList[
      activeIndex
    ]

    return (
      <div>
        <h1>Reviews</h1>
        <img className="user-dp" src={imgUrl} alt={username} />
        <p>{username}</p>
        <p>{companyName}</p>
        <p>{description}</p>
        <button type="button" data-testid="leftArrow" onClick={this.onPrev}>
          <img
            className="left-arrow"
            src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
            alt="left arrow"
          />
        </button>
        <button type="button" data-testid="rightArrow" onClick={this.onNext}>
          <img
            className="right-arrow"
            src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
            alt="right arrow"
          />
        </button>
      </div>
    )
  }
}

export default ReviewsCarousel
