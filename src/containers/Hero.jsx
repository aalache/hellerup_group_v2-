
const Hero = () => {
  return (
    
      <section id="home" className="min-w-screen h-screen snap-start hero-bg bg-linear--to-br from-blue-500 to-green-500   ">

        <div className=" w-full h-full flex flex-col items-center justify-center  py-4 backdrop-blur-3xl bg-black/70 ">

          <div  className=" w-full h-full  flex flex-col items-center justify-center  pt-20  text-center text-white  ">
              <span className="custom-text text-4xl sm:text-[2.8rem] font-semibold opacity-0 animate-[fadeDown_5.5s_ease-in-out_1s_forwards] text-shadow-md ">HELLERUP</span>
              <span className='custom-text  text-[19rem] sm:text-[24rem]  opacity-0 animate-[scaleIn_5s_ease-in-out_forwards] leading-50 sm:leading-60 text-shadow-lg overflow-hidden'>H</span>
              <span className='custom-text text-xl sm:text-[1.5rem] font-semibold relative bottom-[10%] opacity-0 animate-[fadeUp_6s_ease-in-out_2s_forwards] text-shadow-md'>GROUP</span>
          </div>


        </div>

      </section>
    
  )
}

export default Hero