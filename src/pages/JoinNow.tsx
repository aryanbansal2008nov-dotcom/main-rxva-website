import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
const JoinNow = () => {
  const requirements = [{
    text: "You must have an Infinite Flight Pro Subscription.",
    id: 1
  }, {
    text: "You must be at least Grade 3.",
    id: 2
  }, {
    text: "Have an active IFC account, which must be in good standing.",
    id: 3
  }, {
    text: "You must be able to access Discord.",
    id: 4
  }, {
    text: "You must be at least 13 years old or above.",
    id: 5
  }];
  const steps = [
    "Click on the link below.",
    "Fill the information and click submit.",
    "Wait for a staff to get you onboard."
  ];
  return <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Start your journey with Riyadh Air Virtual and become part of our professional pilot community.
          </p>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-background pb-0 pt-[50px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Pilot Requirements
              </h2>
              <p className="text-lg text-muted-foreground mb-6">Join our virtual airline by meeting these basic requirements</p>
              <div className="space-y-4">
                {requirements.map(requirement => <div key={requirement.id} className="flex items-start space-x-3 animate-slide-up" style={{
                animationDelay: `${requirement.id * 0.1}s`
              }}>
                    <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <span className="text-foreground">{requirement.text}</span>
                  </div>)}
              </div>
            </div>

            <div className="animate-slide-up" style={{
            animationDelay: "0.2s"
          }}>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                How to Join
              </h2>
              <p className="text-lg text-muted-foreground mb-6">Getting onboard takes three simple steps</p>
              <ol className="space-y-4">
                {steps.map((step, index) => <li key={step} className="flex items-start space-x-3">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="text-foreground pt-1"><strong>Step {index + 1}:</strong> {step}</span>
                  </li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="py-20 bg-white mt-0 pt-px pb-[70px]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-inherit pl-0 pr-0">
          <div className="text-center mb-16 animate-fade-in">
            
          </div>
          
          <div className="animate-slide-up items-start justify-center flex flex-row pr-[10px] pl-[10px] border-0">
          <a href="https://discord.gg/EpzPQcM2Zk" target="_blank" rel="noopener noreferrer" style={{
            background: '#ffb3ab',
            boxShadow: '0 8px 20px rgba(255, 179, 171, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.1)'
          }} className="px-12 py-6 font-semibold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 text-gray-950 text-2xl sm:text-3xl text-center">Discord Server Invite Link</a>
          </div>
        </div>
      </section>
    </div>;
};
export default JoinNow;