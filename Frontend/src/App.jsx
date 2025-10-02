// import React from 'react'
// import DsaPracticeCard from './components/DSA/DsaPracticeCard'
// import ReferenceSection from './components/ReferenceSection'
// import LifeToolsCard from './components/LifeToolsCard'









// const App = () => {
//   return (
//     <>
//       <DsaPracticeCard/>
//       <ReferenceSection/>
//       <div className="flex flex-wrap gap-6 p-6 justify-center">
//       <LifeToolsCard data={referenceData} />
//       <LifeToolsCard data={codingPlatformsData} />
//       <LifeToolsCard data={learningData} />
//       <LifeToolsCard data={productivityData} />
//       <LifeToolsCard data={careerData} />
//     </div>
//     </>
    
   
//   )
// }

// export default App


import React from 'react'
import DsaPracticeCard from './components/DSA/DsaPracticeCard'
import ReferenceSection from './components/ReferenceSection'
import LifeToolsCard from './components/LifeToolsCard'

// Import all data from data folder
import { referenceData } from './data/referenceData'
import { codingPlatformsData } from './data/codingPlatformsData'
import { learningData } from './data/learningData'
import { productivityData } from './data/productivityData'
import { careerData } from './data/careerData'

const App = () => {
  return (
    <>
      <DsaPracticeCard/>
      <ReferenceSection/>
      <div className="flex flex-wrap gap-6 p-6 justify-center">
        <LifeToolsCard data={referenceData} />
        <LifeToolsCard data={codingPlatformsData} />
        <LifeToolsCard data={learningData} />
        <LifeToolsCard data={productivityData} />
        <LifeToolsCard data={careerData} />
      </div>
    </>
  )
}

export default App
