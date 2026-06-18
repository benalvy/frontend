import commonAPI from "./commonAPI";

// const serverURL="http://localhost:3000"
const serverURL="https://ai-resume-backend-2p5f.onrender.com"
// add resume
export const addResumeAPI = async (reqBody)=>{
    return await commonAPI("POST",`${serverURL}/resumes`,reqBody)
}

//get a resume
export const getAparticularResumeAPI=async (resumeId)=>{
    return await commonAPI('GET',`${serverURL}/resumes/${resumeId}`,"")
}

// update resume

export const updateResumeAPI=async (resumeId,reqBody)=>{
    return await commonAPI("PUT",`${serverURL}/resumes/${resumeId}`,reqBody)
}

//get all resume
export const getAllResumeAPI= async()=>{
    return await commonAPI('GET',`${serverURL}/resumes`,{})
}
 //delete api
export const DeleteResumeAPI=async(resumeId)=>{
    return await commonAPI('DELETE',`${serverURL}/resumes/${resumeId}`,{})
}
