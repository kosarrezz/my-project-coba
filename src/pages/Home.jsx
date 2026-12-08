import Hero from "../components/sections/Hero/Hero";
import CoursesSlider from "../components/sections/CoursesSlider";
import TopInstructors from "../components/sections/TopInstructors";
import WhyUsSection from "../components/sections/WhyUsSection";
import RoadmapSection from "../components/sections/RoadmapSection";
import BestCoursesSection from "../components/sections/BestCoursesSection";
import PopularCategories from "../components/sections/PopularCategories";
import StudentReviewsSection from "../components/sections/StudentReviewsSection";
import LatestNewsSection from "../components/sections/LatestNewsSection";

const Home = () => {
  return (
    <main>
      <Hero />
      <CoursesSlider />
      <TopInstructors />
      <WhyUsSection />
      <RoadmapSection />
      <BestCoursesSection />
      <PopularCategories />
      <StudentReviewsSection />
      <LatestNewsSection />
    </main>
  );
};

export default Home;
