import React from 'react'
import SignupForm from './API/Post'
import { AppProvider } from './Context/ContextContent'
// import Header from './Static/Header'
// import MainContent from './component/MainContext'

const App:React.FC = () => {
 return (
 <>
<AppProvider>
     < SignupForm />
</AppProvider>
 {/* <Header/>
 <MainContent/> */}
 </>
 )
}

export default App