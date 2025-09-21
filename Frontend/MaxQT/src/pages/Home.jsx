import Hero from '../components/Layout/Hero'
import AanayaCollectionSection from '../components/Products/AanayaCollectionSection'
import FeaturedCollection from '../components/Products/FeaturedCollection'
 import SaleBanner from '../components/Common/SaleBanner'
import ProductDetails from '../components/Products/ProductDetails'
 import BrandsSection from './BrandsSection'
import Testimonials from './Testimonials'


const Home = () => {


  return (
    <div>
      <Hero />
      <AanayaCollectionSection />
      <ProductDetails />
      <SaleBanner />
      <FeaturedCollection />
      <BrandsSection/>
      <Testimonials/>
    </div>
  );
};

export default Home