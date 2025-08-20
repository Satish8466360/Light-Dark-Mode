// Write your code here
import {Component} from 'react'

import './index.css'

class LightDarkMode extends Component {
  state = {
    isButtonClick: false,
  }

  onClickButton = () => {
    this.setState(prevState => {
      return {
        isButtonClick: !prevState.isButtonClick,
      }
    })
  }

  render() {
    const {isButtonClick} = this.state
    return (
      <div className="app-container">
        <div className={`card ${isButtonClick ? 'light-mode' : 'dark-mode'}`}>
          <h1 className={`app-heading ${isButtonClick ? 'dark' : 'light'}`}>Click To Change Mode</h1>
          <button className="button" type="button" onClick={this.onClickButton}>
            {isButtonClick ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDarkMode
