import { Route, Routes } from 'react-router-dom'
import './App.css'
import Downloads from './Pages/Downloads'
import Form from './Pages/Form'
import Home from './Pages/Home'
import PageNotFound from './Pages/PageNotFound'
import Steps from './Pages/Steps'
import ViewResume from './Pages/ViewResume'
import Header from './Component/Header'
import Footer from './Component/Footer'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/downloads' element={<Downloads/>}/>
        <Route path='/form' element={<Form/>}/>
        <Route path='/steps' element={<Steps/>}/>
        <Route path='/view/:id/resume' element={<ViewResume/>}/>
        {/* id can be replaced with any other variable */}
        <Route path='/*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App

