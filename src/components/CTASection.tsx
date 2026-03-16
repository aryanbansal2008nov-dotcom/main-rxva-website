import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <h2 className="text-4xl font-bold mb-6">Ready for Takeoff?</h2>
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
          Join the many pilots who've chosen Riyadh Air Virtual for their virtual aviation journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/join">
            <Button variant="cta" size="xl">
              Apply Now
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="cta" size="xl">
              Reach Out To Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
