import React, { useEffect, useState } from 'react'
import { FaBackward, FaFileDownload } from 'react-icons/fa'
import Preview from '../Component/Preview'
import {Link, useParams} from 'react-router-dom'
import Edit from '../Component/Edit'
import { getAparticularResumeAPI } from '../services/allAPI'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

function ViewResume() {

  const [resumeData,setresumeData]=useState({})


  const {id} =useParams()
  console.log(id);

  const getResumeData=async ()=>{
    const result= await getAparticularResumeAPI(id)
    console.log(result);
    if(result.status==200)
    {
      setresumeData(result.data)
    }
  }
  const downloadPDF=async ()=>{
    const input =document.getElementById('result')
    const canvas=await html2canvas(input,{scale :2})
    const imgData=canvas.toDataURL("image/png")

    const pdf=new jsPDF("p","mm","a4")
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=(canvas.height*pdfWidth)/canvas.width
    pdf.addImage(imgData,"png",0,0,pdfWidth,pdfHeight)
    pdf.save(`${resumeData?.fullname}.pdf`)
  }
  useEffect(()=>{
    getResumeData()
  },[id])
  
  return (
    <>
      <div className='container'>
        <div className='row my-3'>
          <div className='col-lg-2'></div>
            <div className='col-lg-8'>
              <div className='d-flex justify-content-center align-content-center gap-5'>
                <button onClick={downloadPDF} className='btn fs-3 me-2'><FaFileDownload/></button>
                <Edit  resumeData={resumeData} setresumeData={setresumeData}/>
                <Link to={'/form'} className='btn fs-2 me-2'><FaBackward/></Link>
              </div>
              <div className='mt-5' id='result'><Preview resumeData={resumeData}/></div>
            </div>
            <div className='col-lg-2'></div>
          </div>
        </div>
    </>
  )
}

export default ViewResume
