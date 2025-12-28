import { useTranslation } from "react-i18next"
import { images } from "../constants"
import { aboutUsData } from "../constants"

const About = () => {

  const {t,i18n } = useTranslation()



  return (
    <section id="about" className="min-w-screen h-full snap-start hero-bg  text-white lg:flex items-center justify-center ">
      <div className="w-full max-w-7xl  mx-auto px-2 sm:px-5 pt-15 pb-5   space-y-8 bg-black/70 backdrop-blur-3xl rounded-md">
        
        <h2 className=" text-white capitalize text-5xl  font-semibold  py-2 overflow-hidden">{t('headers.about')}</h2>

        <div className="w-full overflow-hidden  grid md:grid-cols-2 md:grid-rows-2 gap-5 ">
          <div className="flex flex-col justify-center  gap-4 text-gray-300 ">
            <p >{t(`aboutUs.0`)}</p>
            <p>{t(`aboutUs.1`)}</p>
          </div>

          <div className=" bg-transparent max-h-[36vh] md:max-h-[45vh] lg:max-h-[36vh] rounded-sm overflow-hidden group">
            {/* <img src={images.hug_images.fashion[0].image} alt="company group" className="w-full h-full object-cover scale-110 hover:scale-95 transition-transform duration-300 ease-in-out"/> */}
          </div>

          <div className=" bg-transparent max-h-[36vh] md:max-h-[45vh] lg:max-h-[36vh] rounded-sm overflow-hidden group ">
            {/* <img src={images.hug_images.fashion[1].image} alt="company analysis" className="w-full h-full object-cover scale-110 hover:scale-95 transition-transform duration-300 ease-in-out" /> */}
          </div>

          <div className="flex flex-col justify-center gap-4 text-gray-300">
            <p>{t(`aboutUs.2`)}</p>
            <p>{t(`aboutUs.3`)}</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About