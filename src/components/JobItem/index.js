import {Link} from 'react-router-dom'
import {FaRegStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {IoBag} from 'react-icons/io5'
import './index.css'

const JobItem = props => {
  const {eachJobData} = props
  const {
    id,
    title,
    rating,
    companyLogoUrl,
    packagePerAnnum,
    location,
    employmentType,
    jobDescription,
  } = eachJobData
  return (
    <Link to={`/jobs/${id}`}>
      <li>
        <div className="jobKard">
          <div className="tns">
            <img
              src={companyLogoUrl}
              className="companyImg"
              alt="company logo"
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
          <div>
            <h1 className="Description">Description</h1>
            <p>{jobDescription}</p>
          </div>
        </div>
      </li>
    </Link>
  )
}
export default JobItem
