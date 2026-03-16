import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import aryanProfile from "@/assets/aryan-profile-new.png";
import nekozukiProfile from "@/assets/nekozuki-profile.png";
import devalProfile from "@/assets/deval-profile.png";
import lovermaxProfile from "@/assets/lovermax-profile.png";
import averyProfile from "@/assets/avery-profile.png";

const Staff = () => {
  const milestones = [
    {
      year: "11 October 2025",
      event: "Riyadh Air Applies for IFVARB Certification"
    },
    {
      year: "26 October 2025",
      event: "First international routes launched"
    },
    {
      year: "22 November 2025",
      event: "Certified By the IFVARB"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">Our Staff</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Meet and Learn more about our Staff
            </p>
          </div>
        </div>
      </section>

      {/* Staff Members */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up">
              <CardContent className="p-6">
                <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={aryanProfile}
                    alt="Aryan Bansal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Aryan Bansal</h3>
                <p className="text-muted-foreground mb-2"><strong>CEO & President</strong></p>
                <p className="text-sm text-muted-foreground mb-4">Manages and Evolves the VA while taking the responsibility of its workings.</p>
                <Button
                  className="w-full"
                  onClick={() => window.open('https://community.infiniteflight.com/u/aryan_bansal1/summary', '_blank')}
                >
                  IFC
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6">
                <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={nekozukiProfile}
                    alt="Nekozuki"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Nekozuki</h3>
                <p className="text-muted-foreground mb-2"><strong>Chief Operating Officer</strong></p>
                <p className="text-sm text-muted-foreground mb-4">Takes care of and manages every on ground as well as external operation of the VA</p>
                <Button
                  className="w-full"
                  onClick={() => window.open('https://community.infiniteflight.com/u/nekozuki_2853/summary', '_blank')}
                >
                  IFC
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-6">
                <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={devalProfile}
                    alt="Deval Surana"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Deval Surana</h3>
                <p className="text-muted-foreground mb-2"><strong>Chief Executive Advisor</strong></p>
                <p className="text-sm text-muted-foreground mb-4">Gives periodic advice to the VA thus helping the VA expand quickly</p>
                <Button
                  className="w-full"
                  onClick={() => window.open('https://community.infiniteflight.com/u/deval_surana/summary', '_blank')}
                >
                  IFC
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <CardContent className="p-6">
                <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={lovermaxProfile}
                    alt="Lovermax"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Lovermax</h3>
                <p className="text-muted-foreground mb-2"><strong>Chief Recruiter</strong></p>
                <p className="text-sm text-muted-foreground mb-4">Helps New recruits get onboard the VA and start our journey with us</p>
                <Button
                  className="w-full"
                  onClick={() => window.open('https://community.infiniteflight.com/u/lovermax/summary', '_blank')}
                >
                  IFC
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <CardContent className="p-6">
                <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={averyProfile}
                    alt="Avery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Avery</h3>
                <p className="text-muted-foreground mb-2"><strong>Route Manager</strong></p>
                <p className="text-sm text-muted-foreground mb-4">Manages and regularly updates the routes given in our database</p>
                <Button
                  className="w-full"
                  onClick={() => window.open('https://community.infiniteflight.com/u/avery/summary', '_blank')}
                >
                  IFC
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              From inception to becoming a leading virtual airline
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year} 
                  className="flex items-center space-x-8 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-gradient-primary text-primary-foreground font-bold text-xl px-6 py-4 rounded-lg w-[200px] text-center">
                    {milestone.year}
                  </div>
                  <div className="flex-1 bg-card p-6 rounded-lg shadow-card border">
                    <p className="text-lg text-foreground font-medium">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Staff;
