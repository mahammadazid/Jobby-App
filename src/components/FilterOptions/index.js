import './index.css'

const FilterOptions = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    onChanageOptionIdEmployment,
    onChanageOptionIdSalary,
    activeOptionIdSalary,
  } = props
  const updateActiveIdEmployment = event => {
    onChanageOptionIdEmployment(event.target.value)
  }
  const updateActiveIdSalary = event => {
    onChanageOptionIdSalary(event.target.value)
  }
  return (
    <div className="employeeContainer">
      <h1>Type of Employment</h1>
      {employmentTypesList.map(each => (
        <li key={each.employmentTypeId}>
          <input
            id={each.employmentTypeId}
            value={each.employmentTypeId}
            type="checkbox"
            onChange={updateActiveIdEmployment}
          />
          <label htmlFor={each.employmentTypeId}>{each.label}</label>
        </li>
      ))}

      <hr />
      <div>
        <h1>Salary Range</h1>
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId}>
            <input
              type="radio"
              id={each.salaryRangeId}
              value={each.salaryRangeId}
              onChange={updateActiveIdSalary}
              name="option"
            />
            <label htmlFor={each.salaryRangeId}>{each.label}</label>
          </li>
        ))}
      </div>
    </div>
  )
}
export default FilterOptions
