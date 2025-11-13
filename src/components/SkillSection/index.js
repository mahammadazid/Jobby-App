import './index.css'

const SkillSection = props => {
  const {eachSkill} = props
  const {imageUrl, name} = eachSkill
  return (
    <li className="skillList">
      <img className="skillImage" src={imageUrl} alt={name} />
      <p className="skillName">{name}</p>
    </li>
  )
}
export default SkillSection
