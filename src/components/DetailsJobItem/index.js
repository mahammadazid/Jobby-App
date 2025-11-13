import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {MdLocationOn} from 'react-icons/md'
import {IoBag} from 'react-icons/io5'
import {FaExternalLinkAlt} from 'react-icons/fa'
import Header from '../Header'
import SkillSection from '../SkillSection'
import SimilarJobSection from '../SimilarJobSection'
import './index.css'

const apiStates = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
class DetailsJobItem extends Component {
  state = {
    detailsData: {},
    skillData: {},
    lifeAtCompany: {},
    apiStatus: apiStates.initial,
    similarJobs: {},
  }

  componentDidMount() {
    this.getDetailData()
  }

  getDetailData = async () => {
    this.setState({apiStatus: apiStates.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const rawJobDeatils = data.job_details
      const updatedDeatilsData = {
        companyLogoUrl: rawJobDeatils.company_logo_url,
        companyWebsiteUrl: rawJobDeatils.company_website_url,
        employmentType: rawJobDeatils.employment_type,
        id: rawJobDeatils.id,
        jobDescription: rawJobDeatils.job_description,
        location: rawJobDeatils.location,
        packagePerAnnum: rawJobDeatils.package_per_annum,
        rating: rawJobDeatils.rating,
        title: rawJobDeatils.title,
      }

      const rawSkills = data.job_details.skills
      const updatedSkillsData = rawSkills.map(each => ({
        imageUrl: each.image_url,
        name: each.name,
      }))
      const rawLifeAtCompany = data.job_details.life_at_company
      const updatedLifeAtCompany = {
        description: rawLifeAtCompany.description,
        imageUrl: rawLifeAtCompany.image_url,
      }
      const updatedSimilarJobs = data.similar_jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        similarJobs: updatedSimilarJobs,
        lifeAtCompany: updatedLifeAtCompany,
        skillData: updatedSkillsData,
        detailsData: updatedDeatilsData,
        apiStatus: apiStates.success,
      })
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
      <button onClick={() => this.getDetailData()}>Retry</button>
    </div>
  )

  successView = () => {
    const {detailsData, skillData, lifeAtCompany, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      id,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
    } = detailsData
    const {imageUrl, description} = lifeAtCompany

    return (
      <div>
        <div className="upperKard">
          <div>
            <div className="tns">
              <img
                src={companyLogoUrl}
                className="companyImg"
                alt="job details company logo"
              />
              <div>
                <h1 className="title">{title}</h1>
                <div className="starContainer">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                    alt="star"
                    className="star"
                  />
                  <p>{rating}</p>
                </div>
              </div>
            </div>
            <div className="internshipSalaryAndLocationContainer">
              <div className="internshipAndLocationContainer">
                <div className="locationContainer">
                  <MdLocationOn />
                  <p>{location}</p>
                </div>
                <div className="internshipContainer">
                  <IoBag />
                  <p>{employmentType}</p>
                </div>
              </div>
              <div>
                <p>{packagePerAnnum}</p>
              </div>
            </div>
            <hr />
          </div>
          <div>
            <div className="linkAndDescContainer">
              <h1>Description</h1>
              <div className="linkContainer">
                <a href={companyWebsiteUrl}>Visit</a>
                <FaExternalLinkAlt className="linkIcon" />
              </div>
            </div>
            <p>{jobDescription}</p>
            <h1>Skills</h1>
            <ul className="ulSkill">
              {skillData.map(each => (
                <SkillSection eachSkill={each} key={each.name} />
              ))}
            </ul>
            <div>
              <h1>Life at Company</h1>
              <div className="lifeAtCompany">
                <p>{description}</p>
                <img
                  className="lifeAtCompanyImage"
                  src={imageUrl}
                  alt="life at company"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="similarProjectContainer">
          <h1>Similar Jobs</h1>
          <ul className="similarJobUl">
            {similarJobs.map(each => (
              <SimilarJobSection eachSimilarJob={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    return (
      <div className="detailsDataBg">
        <Header />
        <div className="Kard">
          <div>{this.apiStatusView()}</div>
        </div>
      </div>
    )
  }
}
export default DetailsJobItem
