

const ImageCard = ({id,image,header,category}) => {
  
  let gridStyle = ""

  switch (category) {
    case "sports":
      switch (id ) {
        case 1  :  gridStyle = "col-span-full md:col-span-3 "; break;
        case 2 :  gridStyle = "col-span-2 md:col-span-1  "; break;
        case 3 :  gridStyle = "col-span-full md:col-span-3 "; break;
        case 4 :  gridStyle = "col-span-2 md:col-span-1"; break;
      }    
      break;
    
    case "fashion":
      switch (id ) {
        case 1  :  gridStyle = "col-span-2  sm:col-span-1  "; break;
        case 2 :  gridStyle = "col-span-2 sm:col-span-1 "; break;
        case 3 :  gridStyle = "col-span-2 sm:col-span-2 "; break;
        case 4 :  gridStyle = "col-span-2 sm:col-span-1"; break;
        case 5 :  gridStyle = "col-span-2 sm:col-span-2"; break;
        case 6 :  gridStyle = "col-span-2 sm:col-span-1"; break;
      }    
      break;
  }



  switch (category) {
    case "sports":
      return (
      <div className={`${gridStyle} max-h-[50vh] overflow-hidden flex flex-col items-center justify-center gap-5 pt-2  border border-gray-300 shadow-md `}>
        <p className="bg-linear-to-r from-blue-500 to-green-500 bg-clip-text text-transparent font-semibold capitalize">{header}</p>
        <img src={image} alt="" className={` w-full h-full object-cover`}/>
      </div>
      )
  
    default:
      return (
        <img src={image} alt="" className={`${gridStyle} w-full h-full object-cover`}/>
      )
  }

}

export default ImageCard