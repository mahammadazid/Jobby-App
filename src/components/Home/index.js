import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <div>
    <Header />
    <div className="bgg">
      <div className="homeTextContainer">
        <h1>
          Find The Job That <br /> Fits Your Life
        </h1>
        <p>
          Millions of people are searching for jobs, salary information, company
          reviews. Finf the job that fits your abilities and potential.
        </p>
        <Link to="/jobs">
          <button>Find Jobs</button>
        </Link>
      </div>
    </div>
  </div>
)
export default Home
