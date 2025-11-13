import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errMsg: '',
    errMsgShow: false,
  }

  changeUserName = event => {
    this.setState({username: event.target.value})
  }

  changePassword = event => {
    this.setState({password: event.target.value})
  }

  successForm = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  failureForm = err => {
    console.log(err)
    this.setState({errMsgShow: true, errMsg: err})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.successForm(data.jwt_token)
    } else {
      this.failureForm(data.error_msg)
    }
  }

  render() {
    const {username, password, errMsgShow, errMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="bg">
        <div className="formKard">
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="logo"
            />
          </div>
          <form onSubmit={this.onSubmitForm}>
            <div>
              <label className="labell" htmlFor="username">
                USERNAME
              </label>
              <br />
              <input
                type="text"
                id="username"
                placeholder="Username"
                onChange={this.changeUserName}
                value={username}
              />
              <br />
            </div>
            <div>
              <label className="labell" htmlFor="password">
                PASSWORD
              </label>
              <br />
              <input
                type="password"
                id="password"
                placeholder="Password"
                onChange={this.changePassword}
                value={password}
              />
              <br />
            </div>
            <button type="submit">LogIn</button>
            {errMsgShow ? <p>*{errMsg}</p> : ''}
          </form>
        </div>
      </div>
    )
  }
}
export default Login
