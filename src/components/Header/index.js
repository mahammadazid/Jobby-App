import {Link, withRouter} from 'react-router-dom'
import './index.css'
import Cookies from 'js-cookie'

const Header = props => {
  const logOutBtn = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <nav className="navContainer">
      <ul>
        <Link to="/">
          <li>
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="logo"
            />
          </li>
        </Link>
      </ul>
      <div>
        <ul className="ul">
          <Link to="/">
            <li className="li">Home</li>
          </Link>
          <Link to="/jobs">
            <li className="li">Jobs</li>
          </Link>
        </ul>
      </div>
      <div>
        <button className="logOutBtn" onClick={logOutBtn}>
          Logout
        </button>
      </div>
    </nav>
  )
}
export default withRouter(Header)
