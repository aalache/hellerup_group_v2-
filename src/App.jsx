
import { useEffect, useState } from 'react'
import './App.css'
import {Loading, Navbar} from './components'
import {About, Hero,Brands,Contact, Career, HugManagement, Subsidiaries} from './containers'

function App() {

  const [activeBrand,setActiveBrand] = useState('cosmetics')
  const [activeCategory,setActiveCategory] = useState('fashion');

  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false);
    },1500)

    
  },[])

  useEffect(()=>{
    console.log("Active brand: ",activeBrand);
    console.log("Active category: ",activeCategory);
  },[activeBrand,activeCategory])

  if(loading){
    return <Loading/>
  }

  return (

    <div className="flex h-screen overflow-x-scroll overflow-y-hidden snap-x snap-mandatory  ">
      <Navbar setActiveBrand={setActiveBrand} setActiveCategory={setActiveCategory} />
      <Hero />
      <About />
      <Brands brandActive={activeBrand}/> 
      <Subsidiaries/>
      <HugManagement categoryActive={activeCategory}/>
      <Career/>
      <Contact/>
    </div>

  )
}

export default App
