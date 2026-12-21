import Benefits from "@components/home/Benefits/Benefits"
import FeaturedCategories from "@components/home/FeaturedCategories/FeaturedCategories"
import Hero from "@components/home/Hero/Hero"
import RecentlyViewed from "@components/home/RecentlyViewed/RecentlyViewed"
import TopRated from "@components/home/TopRated/TopRated"
import { Container } from "react-bootstrap"


const Home = () => {
  return (
    <Container>
      <div className="mb-5">
        <Hero />
      </div>
      <div className="mb-5">
        <FeaturedCategories />
      </div>
      <div className="mb-5">
        <TopRated />
      </div>
      <div className="mb-5">
        <RecentlyViewed />
      </div>
      <div className="mb-5">
        <Benefits />
      </div>
    </Container>
  );
}

export default Home
