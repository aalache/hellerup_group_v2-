
const CareerCard = ({ title,dept,location,description }) => {

  return (
    <div className="p-3  bg-black hover:bg-white backdrop-blur-md transition-all duration-200 ease-in-out rounded-md group">
        {/* Job Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-200 group-hover:text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-green-500   transition-all duration-100 mb-2">{title}</h2>

        {/* Department */}
        {/* <p className="text-sm text-gray-400 mb-1">
        <span className="font-semibold">Department : </span>{dept}
        </p> */}

        {/* Location */}
        {/* <p className="text-sm text-gray-500 mb-3">
        <span className="font-semibold">Location: </span>{location}
        </p> */}
        <div className="h-4"/>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-4">{description}</p>

        {/* Button */}
        {/* <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition">
        View Details
        </button> */}
    </div>
  )
}

export default CareerCard