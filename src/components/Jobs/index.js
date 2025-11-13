import {Component} from 'react'
import Header from '../Header'
import Profile from '../Profile'
import FilterOptions from '../FilterOptions'
import AllJobs from '../AllJobs'
import './index.css'

class Jobs extends Component {
  render() {
    return (
      <div className="jobsBg">
        <Header />
        <div className="jobsBottom">
          <div>
            <AllJobs />
          </div>
        </div>
      </div>
    )
  }
}
export default Jobs
