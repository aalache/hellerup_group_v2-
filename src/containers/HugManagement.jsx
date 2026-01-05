import { useTranslation } from "react-i18next"
import { ImageCard } from "../components"
import { hugData, images } from "../constants"
import { useState,useEffect } from "react"


const HugManagement = ({categoryActive}) => {

  const [categoryImages,setCategoryImages] = useState(images.hug_images.sports)
  const {t,i18n} = useTranslation();

  const [activeCategory, setActiveCategory] = useState(categoryActive)

  useEffect(()=> {
    setActiveCategory(categoryActive)
  })

  useEffect(() => {
    setCategoryImages(images.hug_images[activeCategory])
  },[activeCategory])

  return (
    <section id="managements" className="min-w-screen h-full snap-start  bg-white">
      <div className="max-w-7xl py-18 px-2 sm:px-5 md:pt-24 mx-auto space-y-10">
        <div className="space-y-1">
          <h2 className="capitalize text-4xl md:text-5xl pb-3 font-semibold overflow-hidden"> {t(`hugCategories.${activeCategory}`)}</h2>
          <h3 className="text-gray-700">THE LEADING TALENTS AGENCY</h3>
        </div>

        <div className="grid grid-cols-1  gap-10 lg:gap-2 ">
          

          {/* images */}
          <div className=" flex flex-col items-center justify-center ">
            

           { categoryImages.length > 0 && 
            <div className={activeCategory === 'sports' ? 'grid grid-cols-4 w-full min-h-screen gap-1' : 'grid grid-cols-4 w-full h-screen gap-1'}>

              {categoryImages.map((item,index) => (
                <ImageCard key={index} {...item} category={activeCategory}/>
              ))}

            </div>
           }

          </div>

          {/* text */}
          <ul className="flex flex-col gap-4 ">

            {hugData.hugText.map((item,index) => (
              <li key={index} className={index %2 !== 0 ? "bg-[#000814] bg-linear-to-r from-blue-700 to-green-700  rounded-sm  p-2 shadow-sm text-[13px] md:text-[14.5px] text-white" : "text-gray-600 text-sm md:text-[15px] p-2"}> {t(`hugManagement.${index}.content`)} </li>
            ))}

          </ul>

        </div>

      </div>
    </section>
  )
}

export default HugManagement