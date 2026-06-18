import React from 'react'
import { BiLogoGmail } from "react-icons/bi";
import { FaPhoneFlip } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
function Footer() {
  return (
    <>
      <div className="bg-dark text-white">
        <div className="row container p-5">
          <div className="col-lg-4">
            <h3>AI BUILDER</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, corporis iusto aspernatur cupiditate dignissimos magnam laudantium itaque soluta eos earum facere numquam dicta harum neque facilis cumque obcaecati suscipit alias.</p>
          </div>
          <div className='col-lg-4'></div>
          <div className='col-lg-4'>
            <h3>Contact Us</h3>
            <p><BiLogoGmail />     resumebuilder@gmail.com</p>
            <p><FaPhoneFlip />     9447815065</p>
            <h4>Connect with us</h4>
            <div className="d-flex gap-4 mt-3">
              <FaInstagram />
              <FaFacebookF />
              <FaWhatsapp />
            </div>
          </div>
        </div>
        <div className="pb-5">
          <h5 className='text-center'>Designed with us</h5>
        </div>
      </div>
    </>
  )
}

export default Footer
