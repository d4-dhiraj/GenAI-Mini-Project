import React from 'react'
import './style/Home.scss'


const Home = () => {
  return (
    <main className='home'>
        <div className="interview-input-group">
              <div className='left'>
                    <label htmlFor="jobDescription">Job Description</label>
                  <textarea name="jobDescription" id="jobDescription" placeholder="Enter Job description here."></textarea>

              </div>
              <div className="right">
                  <div className="input-group">
                        <p>Resume <small className='highlight'>(User Resume and selff description together for best result)</small></p>
                      <label htmlFor="resume" className='file-label'>Upload Resume:</label>
                      <input hidden type="file" name="resume" id="resume" accept=".pdf" />
                  </div>
                  <div className="input-group">
                      <label htmlFor="selfDescription">Self Description:</label>
                      <textarea name="selfDescription" id="selfDescription" placeholder="Enter Self description here."></textarea>
                  </div>
                  <button type="submit" className='button primary-button'>Generate Interview Report</button>
              </div>
        </div>
    </main>
  )
}

export default Home