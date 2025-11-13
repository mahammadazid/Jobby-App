import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

const apiStates = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
class Profile extends Component {
  state = {profileData: null, apiStatus: apiStates.initial}

  componentDidMount() {
    this.getProfileData()
  }

  getProfileData = async () => {
    this.setState({apiStatus: apiStates.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const profData = data.profile_details
      const updatedData = {
        name: profData.name,
        profileImageUrl: profData.profile_image_url,
        shortBio: profData.short_bio,
      }
      this.setState({profileData: updatedData, apiStatus: apiStates.success})
    } else {
      this.setState({apiStatus: apiStates.failure})
    }
  }

  successView = () => {
    const {profileData} = this.state
    return (
      <div className="profileBg">
        <img
          src={profileData.profileImageUrl}
          className="profileImg"
          alt="profile"
        />
        <h1 className="profileName">{profileData.name}</h1>
        <p className="profileDta">{profileData.shortBio}</p>
      </div>
    )
  }

  loadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  failureView = () => (
    <div>
      <button onClick={() => this.getProfileData()} type="button">
        Retry
      </button>
    </div>
  )

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStates.success:
        return this.successView()
      case apiStates.failure:
        return this.failureView()
      case apiStates.inProgress:
        return this.loadingView()
      default:
        return null
    }
  }
}
export default Profile
