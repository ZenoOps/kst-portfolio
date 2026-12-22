import { useEffect, useState } from "react";
import { Activity, Award, GraduationCap, Headset, Languages, Network, Router, Users } from "lucide-react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillCard } from "@/components/SkillCard";
import { TimelineItem } from "@/components/TimelineItem";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/lib/profile";

const experience = {
  year: "November 2025 – Present",
  title: profile.role,
  description: "Horizon Telecom International Company Limited",
  highlights: [
    "Monitor network performance and investigate real-time alarms using ZTE U2000 and Netnumen.",
    "Troubleshoot Layer 2 and Layer 3 connectivity, resolve attribute tickets within service level agreements and escalate critical faults to senior engineers.",
    "Configure network IDs and subscriber links to activate fiber-to-the-home (FTTH) service.",
    "Coordinate installations and repairs between the ISP back office and field engineers, including equipment checks at distribution points.",
    "Record configuration changes, daily maintenance work and incident reports."
  ]
};

const skillCategories = [
  {
    category: "Routing & Switching",
    skills: ["VLAN configuration", "Subnetting", "Basic OSPF"],
    icon: Network
  },
  {
    category: "Network Monitoring",
    skills: ["ZTE U2000", "Netnumen NMS", "Alarm management"],
    icon: Activity
  },
  {
    category: "ISP Operations",
    skills: ["FTTH provisioning", "Service activation", "Network ID configuration"],
    icon: Router
  },
  {
    category: "Ticketing & Support",
    skills: ["Attribute tickets", "Helpdesk support", "Incident troubleshooting"],
    icon: Headset
  },
  {
    category: "Field Coordination",
    skills: ["Onsite team coordination", "Equipment readiness checks", "Technical documentation"],
    icon: Users
  },
  {
    category: "Languages",
    skills: ["Burmese", "English", "French"],
    icon: Languages
  }
];

const education = [
  {
    name: "Bachelor of Science in Health Science",
    description: "University of the People (UoPeople) · Second year",
    icon: GraduationCap
  },
  {
    name: "CCNA Diploma (Local)",
    description: "Routing, switching and network fundamentals",
    icon: Award
  }
];

const Index = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <ParticleBackground />

      {/* Hero Section */}
      <section className={`
        flex min-h-screen items-center justify-center p-4 sm:p-8
        transition-all duration-1000 ease-out
        ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}>
        <div className="glass rounded-3xl px-5 py-10 sm:p-12 md:p-16 max-w-6xl w-full
                        shadow-2xl border border-border/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5
                          rounded-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20
                          rounded-3xl opacity-30 animate-gradient-shift blur-sm -z-10" />
          <ProfileSection />
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 pb-2
                          bg-gradient-to-r from-primary via-accent to-primary
                          bg-clip-text text-transparent">
              Experience
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <TimelineItem {...experience} isActive />
          </ScrollReveal>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="px-5 pt-12 sm:px-8 md:pt-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2
              id="projects-title"
              className="mx-auto mb-6 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text
                         pb-1 text-center text-4xl font-bold tracking-tight text-transparent md:mb-10 md:text-5xl"
            >
              Projects
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <ProjectCard />
          </ScrollReveal>
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2
              id="skills-title"
              className="mx-auto mb-6 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text
                         text-center text-4xl font-bold tracking-tight text-transparent md:mb-10 md:text-5xl"
            >
              Skills &amp; Languages
            </h2>
          </ScrollReveal>

          <ScrollReveal>
            <SkillCard categories={skillCategories} />
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 pb-2
                          bg-gradient-to-r from-primary via-accent to-primary
                          bg-clip-text text-transparent">
              Education &amp; Training
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map(({ name, description, icon: Icon }, index) => (
              <ScrollReveal key={name} delay={index * 150}>
                <Card className="h-full text-center bg-card/80 backdrop-blur-sm border-border/20
                                hover:border-primary/30 transition-all duration-500 hover:shadow-2xl
                                hover:shadow-primary/10 hover:-translate-y-2">
                  <CardHeader className="items-center space-y-3">
                    <Icon className="w-8 h-8 text-primary" aria-hidden="true" />
                    <CardTitle className="text-xl leading-snug">{name}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-8">
        <ScrollReveal>
          <ContactForm />
        </ScrollReveal>
      </section>

      <footer className="py-8 px-8 text-center border-t border-border/20">
        <ScrollReveal>
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </ScrollReveal>
      </footer>

      {/* Ambient light effects */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full
                        filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full
                        filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default Index;
