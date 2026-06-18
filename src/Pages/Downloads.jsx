import React, { useEffect, useState } from 'react'
import { MdDeleteForever } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { DeleteResumeAPI, getAllResumeAPI } from '../services/allAPI'
import Swal from 'sweetalert2'
function Downloads() {
  const [allResumes, setallResumes] = useState([])

  const getAllResumes = async () => {
    const result = await getAllResumeAPI()
    // console.log(result);
    setallResumes(result.data)
  }

  const handleDeleteResume = async (id) => {
    try {
      if (confirm('Are you sure?')) {
        const result = await DeleteResumeAPI(id)
      }
      getAllResumes()
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getAllResumes()
  }, [])
  return (
    <>
      <div className='container mt-5' style={{ height: 'auto' }}>
        <div className='d-flex justify-content-between'>
          <h1>Download Resume History</h1>
          <Link to={'/form'} className='text-decoration-none'>Back</Link>
        </div>
        <div className='row mt-5'>
          {
            allResumes.map((resume, index) => (
              <div key={index} className='col-lg-4 mb-3 shadow rounded'>
                <div className='d-flex justify-content-between p-3'>
                  <button className='btn fs-5 text-danger' onClick={(id) => handleDeleteResume(resume.id)}><MdDeleteForever /></button>
                </div>
                <div>
                  <h3>{resume.fullname}</h3>
                  <h5>{resume.location}</h5>
                  <h5>{resume.jobTitle}</h5>
                </div>
              </div>
            ))
          }
        </div>
        <div className='text-center mt-5'><p>No Resume are downloaded Yet!</p></div>
      </div>
    </>
  )
}

export default Downloads
