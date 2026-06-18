import React from 'react'
import { FaFileDownload } from 'react-icons/fa'
import { IoDocumentTextSharp } from 'react-icons/io5'
import {Link } from 'react-router-dom'
function Steps() {
  return (
    <>
      <div style={{ minHeight: '80vh' }} className='my-5'>
        <h1 className='text-center'>Create an ATS friendly Resume in Minutes with AI</h1>
        <div className='container mt-5'>
          <div className='row'>
            <div className='col-md-1'></div>
            <div className='col-md-4 rounded p-5 shadow text-center mt-md-0 mt-5'>
              <IoDocumentTextSharp className='fs-1 text-primary mb-3' />
              <h4>Add Your Details</h4>
              <p>Our Ai Will generate Skills & summary</p>
              <h5>Step 1</h5>
            </div>
            <div className='col-md-2'></div>
            <div className='col-md-4 rounded p-5 shadow text-center mt-md-0 mt-5'>
              <FaFileDownload className='fs-1 text-danger mb-3' />
              <h4>Download Your Resume</h4>
              <p>Downlod PDF and start Applying</p>
              <h5>Step 2</h5>
            </div>
            <div className='col-md-1'></div>
          </div>
          <div className='text-center mt-5'>
            <Link to={'/form'} className="btn text-light" style={{backgroundColor:'black'}}>Lets Start</Link >
          </div>
        </div>
      </div>
    </>
  )
}

export default Steps
