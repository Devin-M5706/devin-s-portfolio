import { testimonials } from "../constants";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          chapter="— V —"
          title="Echoes Along the Journey"
          sub="Voices from those who walked alongside"
        />

        <div className="lg:columns-3 md:columns-2 columns-1 mt-16">
          {testimonials.map((testimonial, index) => (
            <GlowCard card={testimonial} key={index} index={index}>
              <div className="flex items-center gap-3">
                <div>
                  <img src={testimonial.imgPath} alt="" />
                </div>
                <div>
                  <p
                    className="font-bold"
                    style={{
                      fontFamily: '"Cinzel", serif',
                      color: "var(--frieren-white)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    style={{
                      color: "var(--frieren-amber)",
                      fontSize: "0.75rem",
                      fontFamily: '"Cinzel", serif',
                      letterSpacing: "0.08em",
                    }}
                  >
                    {testimonial.mentions}
                  </p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
