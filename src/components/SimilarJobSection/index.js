import {MdLocationOn} from 'react-icons/md'
import {IoBag} from 'react-icons/io5'
import './index.css'

const SimilarJobSection = props => {
  const {eachSimilarJob} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = eachSimilarJob
  return (
    <li className="similarList">
      <div className="tns">
        <img
          src={companyLogoUrl}
          className="companyImg"
          alt="similar job company logo"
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
      <h1>Description</h1>
      <p>{jobDescription}</p>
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
      </div>
    </li>
  )
}
export default SimilarJobSection
