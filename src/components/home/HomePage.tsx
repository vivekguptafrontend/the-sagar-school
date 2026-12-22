import Banner from "./Banner";
import CampusMapSection from "./CampusMapSection";
import ScrollGallerySection from "./ScrollGallerySection";
import UpcomingEventsSection from "./UpcomingEventsSection";
import AffiliationsSection from "./AffiliationsSection";
import SchoolLifeSection from "./SchoolLifeSection";
import VideoSection from "./VideoSection";
import LifeAtSchoolSection from "./LifeAtSchoolSection";
import RecognitionSection from "./RecognitionSection";
import JourneySection from "./JourneySection";
import FounderMessageSection from "./FounderMessageSection";
import AlumniSection from "./AlumniSection";
import AnnouncementSlider from "./AnnouncementSlider";
import FamilySection from "./FamilySection";
import EnquirySection from "./EnquirySection";
import styles from "../../styles/HomePage.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <Banner />
      <CampusMapSection />
      <ScrollGallerySection />
      <UpcomingEventsSection />
      <AffiliationsSection />
       <LifeAtSchoolSection />
      <SchoolLifeSection />
      <VideoSection />
      <RecognitionSection />
      <JourneySection />
      <FounderMessageSection />
      <AlumniSection />
      <AnnouncementSlider />
      <FamilySection />
      <EnquirySection />
    </main>
  );
}
