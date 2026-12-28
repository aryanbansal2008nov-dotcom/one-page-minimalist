import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import aryanCard from "@/assets/staff-aryan.png";
import nekozukiCard from "@/assets/staff-nekozuki.png";
import lovermaxCard from "@/assets/staff-lovermax.png";
import alabnanhsirkCard from "@/assets/staff-alabnanhsirk.png";
import streetBullerCard from "@/assets/staff-streetbuller.png";
import devalCard from "@/assets/staff-deval.png";
import albertCard from "@/assets/staff-albert.png";
import gummyChewyCard from "@/assets/staff-gummychewy.png";

const ifcLink = (username: string) => `https://community.infiniteflight.com/u/${username}/summary`;

const staff = [
  {
    name: "Aryan Bansal",
    ifc: "Aryan_Bansal1",
    role: "Chief Executive Officer",
    description: "Leads Riyadh Air Virtual, sets its direction and takes responsibility for how the VA runs.",
    image: aryanCard,
  },
  {
    name: "Nekozuki",
    ifc: "Nekozuki_2853",
    role: "Chief Operating Officer",
    description: "Oversees the day-to-day running of the VA and keeps every operation on track.",
    image: nekozukiCard,
  },
  {
    name: "Lovermax",
    ifc: "Lovermax",
    role: "Chief of Human Resources",
    description: "Looks after our pilots and staff, from their first day onboard to life in the community.",
    image: lovermaxCard,
  },
  {
    name: "alabnanhsirk",
    ifc: "alabnanhsirk",
    role: "Chief of Flight Operations",
    description: "Manages our routes, schedules and flying standards so every flight feels realistic.",
    image: alabnanhsirkCard,
  },
  {
    name: "StreetBuller",
    ifc: "StreetBuller",
    role: "Chief Marketing Officer",
    description: "Grows the VA's presence and shares our story with the Infinite Flight community.",
    image: streetBullerCard,
  },
  {
    name: "Deval Surana",
    ifc: "Deval_Surana",
    role: "Chief Executive Advisor",
    description: "Advises the executive team on strategy and helps the VA expand.",
    image: devalCard,
  },
  {
    name: "Albert",
    ifc: "Yuyuiuy",
    role: "Recruiter",
    description: "Welcomes new applicants and guides them through joining the VA.",
    image: albertCard,
  },
  {
    name: "GummyChewy",
    ifc: "GummyChewy",
    role: "Social Media Manager",
    description: "Runs our social media channels and keeps the community up to date with the VA's latest news.",
    image: gummyChewyCard,
  },
];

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
            {staff.map((member, index) => (
              <Card
                key={member.ifc}
                className="shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                  <p className="text-muted-foreground mb-2"><strong>{member.role}</strong></p>
                  <p className="text-sm text-muted-foreground mb-4">{member.description}</p>
                  <Button asChild className="w-full">
                    <a href={ifcLink(member.ifc)} target="_blank" rel="noopener noreferrer">
                      IFC
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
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
