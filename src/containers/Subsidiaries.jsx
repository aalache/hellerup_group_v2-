import { useTranslation } from "react-i18next"
import { images } from "../constants"

const Subsidiaries = () => {

    const {t,i18n} = useTranslation()
    const subsidiaries = images.subsidiaries;

  return (
    <section id="subsidiaries" className="min-w-screen h-full snap-start hero-bg shadow-xl">
        <div className="w-full h-full backdrop-blur-3xl bg-black/80">
            <div className="w-full  max-w-7xl  mx-auto px-2 py-18 sm:px-5 sm:py-15 md:pt-24 space-y-8 ">
                <h2 className="capitalize text-4xl md:text-5xl pb-3 font-semibold overflow-hidden text-white ">{t(`headers.subsidiaries`)}</h2>
                <div className="w-full flex h-50 ">
                    {subsidiaries.map((item,index)=> (
                        <img key={index} src={item.image} alt="logo" className="rounded-sm  object-cover bg-white hover:rounded-md transition-all  duration-200 ease-in-out " />
                    ))}
                </div>
            </div>
        </div>
    </section>
  )
}

export default Subsidiaries