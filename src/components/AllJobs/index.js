import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaSearch} from 'react-icons/fa'
import FilterOptions from '../FilterOptions'
import Profile from '../Profile'
import JobItem from '../JobItem'

import './index.css'

const apiStates = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]
class AllJobs extends Component {
  state = {
    allJobsData: null,
    apiStatus: apiStates.initial,
    activeOptionIdEmployment: [],
    activeOptionIdSalary: '',
    searchInput: '',
  }

  componentDidMount() {
    this.getAllJobs()
  }

  getAllJobs = async () => {
    this.setState({apiStatus: apiStates.inProgress})
    const {
      activeOptionIdEmployment,
      activeOptionIdSalary,
      searchInput,
    } = this.state
    const url = `https://apis.ccbp.in/jobs?employment_type=${activeOptionIdEmployment.join(
      ',',
    )}&minimum_package=${activeOptionIdSalary}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        packagePerAnnum: each.package_per_annum,
        location: each.location,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
      }))
      this.setState({allJobsData: updatedData, apiStatus: apiStates.success})
    } else {
      this.setState({apiStatus: apiStates.failure})
    }
  }

  apiStatusView = () => {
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

  loadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  failureView = () => (
    <div className="loader-center">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button onClick={() => this.getAllJobs()} type="button">
        Retry
      </button>
    </div>
  )

  successView = () => {
    const {allJobsData} = this.state
    if (allJobsData.length === 0) {
      return (
        <div className="no-jobs-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }

    return (
      <div className="alljobContainer">
        <ul>
          {allJobsData.map(eachData => (
            <JobItem eachJobData={eachData} key={eachData.id} />
          ))}
        </ul>
      </div>
    )
  }

  onChanageOptionIdEmployment = idValue => {
    this.setState(prevState => {
      const isAlreadySelected = prevState.activeOptionIdEmployment.includes(
        idValue,
      )
      const updatedData = isAlreadySelected
        ? prevState.activeOptionIdEmployment.filter(item => item !== idValue)
        : [...prevState.activeOptionIdEmployment, idValue]
      return {activeOptionIdEmployment: updatedData}
    }, this.getAllJobs)
  }

  onChanageOptionIdSalary = idValue => {
    this.setState({activeOptionIdSalary: idValue}, this.getAllJobs)
  }

  changeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  clickedSearch = () => {
    this.getAllJobs()
  }

  render() {
    return (
      <div className="main">
        <div className="left">
          <Profile />
          <hr />
          <ul>
            <FilterOptions
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              onChanageOptionIdEmployment={this.onChanageOptionIdEmployment}
              onChanageOptionIdSalary={this.onChanageOptionIdSalary}
            />
          </ul>
        </div>
        <div className="searchContainer">
          <div className="searchIconContainer">
            <input type="search" onChange={this.changeSearchInput} />
            <button
              className="search searchIcon"
              data-testid="searchButton"
              onClick={this.clickedSearch}
              type="button"
            >
              <FaSearch />
            </button>
          </div>
          <div>{this.apiStatusView()}</div>
        </div>
      </div>
    )
  }
}
export default AllJobs
