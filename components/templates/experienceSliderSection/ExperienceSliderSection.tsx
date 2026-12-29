import BaseSkillSlider from '@/components/materials/sliders/baseSkillSlider/BaseSkill.slider';

const ExperienceSliderSection = () => {
  const date = new Date();
  return (
    <section className="container flex flex-col items-center my-10 md:flex-row md:justify-between mx-auto md:mt-12 ">
      <div className="relative flex items-center justify-center p-2 my-6 lg:w-[10%] md:basis-[20%] w-full">
        <div
          aria-hidden
          className="pointer-events-none absolute z-0 inset-0 blur-2xl bg-[radial-gradient(ellipse_at_40%_45%,var(--c-xp-shadow),transparent_70%)] rounded-[60%_40%_55%_45%/50%_60%_40%_50%]"
        />
        <p className="relative z-10 flex flex-col md:text-start text-gray-400 text-[16px] font-normal text-center">
          + {date.getFullYear() - 2023} years
          <span className="text-white font-bold text-[80px] text-center p-1 leading-25">XP</span>
          developping
        </p>
      </div>
      <div className=" w-full md:w-[80%] p-8">
        <BaseSkillSlider />
      </div>
    </section>
  );
};
export default ExperienceSliderSection;
