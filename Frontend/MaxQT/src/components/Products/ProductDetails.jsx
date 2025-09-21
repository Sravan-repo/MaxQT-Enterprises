// import { FaRegStickyNote, FaCube, FaInfoCircle } from 'react-icons/fa'
import { FaRegStickyNote, FaCube, FaInfoCircle, FaSmile, FaClipboardList, FaTools } from 'react-icons/fa'

const ProductDetails = () => {

  return (
    <div className="min-h-[300px] bg-gray-900 text-white flex flex-col justify-center items-start mb-2 px-4">
      <div className="max-w-5xl w-full mx-auto py-16">
        <h1 className="text-center mb-2">
          <span className="text-2xl md:text-4xl font-semibold mb-1 block">
            What We Do?  
          </span>
        </h1>
        <p className="text-lg mx-auto text-center text-gray-200 mb-6 max-w-xl">
          Innovative Mechanical Fastening Solutions for Every Industry
        </p>
        {/* Flex Row: Vision, Mission, About */}
        <div className="flex flex-col md:flex-row md:space-x-8 space-y-6 md:space-y-0">

          {/* About  */}
          <div className="flex-1 bg-gradient-to-br from-gray-900 via-[#23233d] to-gray-900 
    border border-white/10   p-8 flex flex-col items-start
    shadow-2xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)] 
    transition-shadow duration-300 group backdrop-blur-sm">
            <FaInfoCircle size={32} className="text-red-900 mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-lg font-semibold mb-3 text-white tracking-wide">Why Us</h2>
            <p className="text-sm text-gray-200 mb-6 leading-relaxed">
              MaxQT Enterprises is a leading provider of high-quality pneumatic
              tools and fastening solutions. With a commitment to innovation
              and customer satisfaction, we deliver products that enhance
              productivity and efficiency across various industries.
            </p>
          </div>

          {/* Vision */}
          <div className="flex-1 bg-gradient-to-br from-gray-900 via-[#23233d] to-gray-900 
    border border-white/10   p-8 flex flex-col items-start
    shadow-2xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)] 
    transition-shadow duration-300 group backdrop-blur-sm">
            <FaRegStickyNote size={28} className="text-red-900 mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-lg font-semibold mb-2">Vision</h2>
            <p className="text-sm text-gray-200 mb-6 leading-relaxed">
              Our aim is to empower users by providing a seamless dashboard
              experience for managing profile and orders.
              Our goal is to to buy from the global market and to sell to Indian customers.
            </p>
          </div>
          {/* Mission */}
          <div className="flex-1 bg-gradient-to-br from-gray-900 via-[#23233d] to-gray-900 
    border border-white/10   p-8 flex flex-col items-start
    shadow-2xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)] 
    transition-shadow duration-300 group backdrop-blur-sm">
            <FaCube size={28} className="text-red-900 mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-lg font-semibold mb-2">Mission</h2>
            <p className="text-sm text-gray-200 mb-6 leading-relaxed">
              Reliable, secure, and timely service—helping you efficiently
              manage your e-commerce journey.
              Quality and on-time service and delivery of material to enhance the business of the customers
            </p>
          </div>
        </div>
     

            {/* Stats Row */}
            {/* <div className="inset-0 w-full bg-gray-100 py-10 px-4"> */}
              <div className="max-w-full mt-6 mx-auto flex flex-col sm:flex-row  gap-y-8 sm:gap-y-0">
                {/* Happy Customers */}
                <div className="flex flex-col items-center flex-1">
                  <FaSmile className="text-red-800 mb-2" size={32} />
                  <div className="text-3xl text-center font-semibold text-gray-400">180+</div>
                  <div className="text-center text-gray-100 mt-1">Happy Customers</div>
                </div>
                {/* Services */}
                <div className="flex flex-col items-center flex-1">
                  <FaClipboardList className="text-red-800 mb-2" size={32} />
                  <div className="text-3xl text-center font-semibold text-gray-400">221+</div>
                  <div className="text-base text-gray-100 mt-1">Services</div>
                </div>
                {/* Nailers */}
                <div className="flex flex-col items-center flex-1">
                  <FaRegStickyNote className="text-red-800 mb-2" size={32} />
                  <div className="text-3xl font-semibold text-center text-gray-400">1463+</div>
                  <div className="text-base text-gray-100 mt-1">Nailers</div>
                </div>
                {/* Staplers */}
                <div className="flex flex-col items-center flex-1">
                  <FaTools className="text-red-800 mb-2" size={32} />
                  <div className="text-3xl font-semibold text-center text-gray-400">150+</div>
                  <div className="text-base text-gray-100 mt-1">Staplers</div>
                </div>
              </div>
            {/* </div> */}

       </div>      
    </div>
  )
}

export default ProductDetails
