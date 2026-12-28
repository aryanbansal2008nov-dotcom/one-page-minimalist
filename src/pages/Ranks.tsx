import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import rank1 from "@/assets/rank-card-cadet-pilot.png";
import rank2 from "@/assets/rank-card-junior-first-officer.png";
import rank3 from "@/assets/rank-card-first-officer.png";
import rank4 from "@/assets/rank-card-senior-first-officer.png";
import rank5 from "@/assets/rank-card-captain.png";
import rank6 from "@/assets/sfeer-elite-falcon.png";

// Brand colours of our codeshare partners, used when their names appear in text.
const airlineColours: Record<string, string> = {
  "Air China": "#D7000F",
  "Air Europa": "#0072CE",
  "China Eastern Airlines": "#1B3A8C",
  "Egyptair": "#00205B",
  "Turkish Airlines": "#C8102E",
  "Virgin Atlantic": "#E10A0A",
  "Saudia": "#046A38",
  "ANA": "#13448F",
  "Air India": "#7A1F5C",
  "Delta": "#C01933",
  "Air France": "#002157",
  "KLM": "#00A1DE",
  "Singapore Airlines": "#B8860B",
};

const airlinePattern = new RegExp(
  `(${Object.keys(airlineColours).sort((a, b) => b.length - a.length).join("|")})`,
  "g",
);

const BenefitText = ({ text }: { text: string }) => (
  <>
    {text.split(airlinePattern).map((part, i) =>
      airlineColours[part] ? (
        <span key={i} className="font-bold text-[1.08em]" style={{ color: airlineColours[part], WebkitTextStroke: "0.6px currentColor" }}>
          {part}
        </span>
      ) : (
        part
      ),
    )}
  </>
);

const Ranks = () => {
  const navigate = useNavigate();
  
  const ranks = [
    {
      title: "Cadet Pilot",
      hours: "0-20 hours",
      benefits: ["Unlocks Boeing 787-9", "Can fly flights within 4 hours", "Unlocks ROTW below 4 hours", "Events Unlocked"],
      image: rank1
    },
    {
      title: "Junior First Officer",
      hours: "20-50 hours",
      benefits: ["Unlocks Air China, Air Europa and China Eastern Airlines codeshares", "Can fly flights within 6 hours", "Unlocks all ROTW"],
      image: rank2
    },
    {
      title: "First Officer",
      hours: "50-125 hours",
      benefits: ["Unlocks flights within 9 hours", "Unlocks Egyptair, Turkish Airlines and Virgin Atlantic codeshares"],
      image: rank3
    },
    {
      title: "Senior First Officer",
      hours: "125-225 hours",
      benefits: ["Unlocks all flights within 12 hours", "Unlocks Saudia, ANA and Air India codeshares", "Unlocks A380 codeshare routes", "Unlocks cargo codeshares"],
      image: rank4
    },
    {
      title: "Captain",
      hours: "225-400 hours",
      benefits: ["Unlocks Delta, Air France-KLM and Singapore Airlines codeshares", "Unlocks all flights with no hour restrictions", "Can fly all aircrafts across fleets"],
      image: rank5
    },
    {
      title: "Sfeer Elite Falcon",
      hours: "400+ hours",
      benefits: ["Unlocks Sfeer Royalty"],
      image: rank6,
      hasRoyaltyButton: true
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">Career Progression</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Advance through the ranks and unlock new opportunities
            </p>
          </div>
        </div>
      </section>

      {/* Ranking System */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ranks.map((rank, index) => (
              <Card 
                key={rank.title}
                className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {rank.image && (
                  <div className="w-full overflow-hidden">
                    <img 
                      src={rank.image} 
                      alt={rank.title}
                      className="w-full h-auto object-contain rounded-t-lg"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-primary text-lg">{rank.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{rank.hours}</p>
                </CardHeader>
                <CardContent className={rank.hasRoyaltyButton ? "mt-auto pb-10" : undefined}>
                  <div className="space-y-2">
                    {rank.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground"><BenefitText text={benefit} /></span>
                      </div>
                    ))}
                    {rank.hasRoyaltyButton && (
                      <Button 
                        onClick={() => navigate('/royalty')}
                        className="w-full mt-4"
                        style={{ 
                          background: 'linear-gradient(135deg, #EFBF04 0%, #F5D565 50%, #EFBF04 100%)',
                          color: '#000',
                          fontWeight: 'bold',
                          boxShadow: '0 4px 15px rgba(239, 191, 4, 0.4)'
                        }}
                      >
                        Sfeer Royalty
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ranks;
