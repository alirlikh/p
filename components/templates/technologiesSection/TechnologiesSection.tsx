import TechnologiesSlider from "@/components/materials/sliders/technologiesSlider/Technologies.slider";
import getTechnology from "@/data/server/getTechnologies";
import { AnimatedHeading, FadeInWrapper } from "./AnimatedTechnologies";

const TechnologiesSection = async () => {
  const technologies = await getTechnology();

  return (
    <section className="mt-60 mb-20">
      <AnimatedHeading>
        The technologies I’ve been using...
      </AnimatedHeading>
      <FadeInWrapper>
        <TechnologiesSlider technologies={technologies} />
      </FadeInWrapper>
    </section>
  );
};
export default TechnologiesSection;
