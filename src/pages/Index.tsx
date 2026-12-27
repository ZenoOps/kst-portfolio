import { ParticleBackground } from "@/components/ParticleBackground";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillCard } from "@/components/SkillCard";
import { TimelineItem } from "@/components/TimelineItem";
import { ContactForm } from "@/components/ContactForm";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Award, Trophy, Star, Briefcase, Boxes, Cloud, Workflow } from "lucide-react";

const Index = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projects = [
    {
      title: "AWS ECS Fargate Platform",
      icon: Boxes,
      description: "I used Terraform to build a container platform across two Availability Zones. GitHub Actions automates blue-green deployments, and SigNoz collects logs, metrics and traces.",
      diagram: {
        src: "/aws-ecs-fargate-platform.png",
        alt: "An Application Load Balancer routes requests to private ECS Fargate services backed by PostgreSQL and Valkey. A peered VPC hosts OpenTelemetry and SigNoz.",
        width: 4360,
        height: 2240,
      },
      githubUrl: "https://github.com/ZenoOps/aws-ecs-fargate-platform"
    },
    {
      title: "Portfolio in the Cloud",
      icon: Cloud,
      description: "I hosted my portfolio on AWS Amplify with Route 53 for DNS. Lambda and Amazon SNS sent contact form notifications by email.",
      diagram: {
        src: "/portfolio-in-the-cloud.png",
        alt: "GitHub deploys the portfolio to AWS Amplify. Route 53 handles DNS, and the contact form triggers Lambda to notify an SNS subscriber.",
        width: 906,
        height: 463,
      },
      githubUrl: "https://github.com/ZenoOps/kst-portfolio"
    },
    {
      title: "CI/CD on AWS",
      icon: Workflow,
      description: "I used CodePipeline, CodeBuild and CloudFormation to automate Docker builds and deployments to Amazon ECS from GitHub.",
      diagram: {
        src: "/CI-CD-on-AWS.png",
        alt: "GitHub triggers CodePipeline and CodeBuild. Amazon ECR stores the images for frontend and backend services running on ECS with Fargate.",
        width: 1432,
        height: 621,
      },
      githubUrl: "https://github.com/ZenoOps/CI-CD_lab"
    }
  ];

  const timelineData = [
    {
      year: "2021",
      title: "Started Networking Journey",
      description: "Began my journey in the IT and Networking field by studying for the CompTIA Network+ certification. This foundational step sparked my interest in networking concepts and technologies, laying the groundwork for my future career in network operations and cloud computing.",
      highlights: [
        "CompTIA Network+ certification studies",
        "Foundational networking concepts",
        "Network protocols and technologies"
      ]
    },
    {
      year: "2022",
      title: "Junior Network Operations Center Engineer", 
      description: "Joined an ISP as a Junior NOC Engineer, responsible for smooth operation processes between internal teams and monitoring the network stability.",
      highlights: [
        "Assigned customer complaint tickets to the relevant LSP and FE teams",
        "Documented incidents and performed network analysis for reporting and further network optimizations",
        "Monitored the network infrastructure"
      ]
    },
    {
      year: "2023",
      title: "Senior Network Operations Center Engineer",
      description: "Promoted to Senior NOC, leading a team to ensure the stability and performance of network operations and the infrastructure.",
      highlights: [
        "Troubleshot and resolved network incidents to minimize downtime and impact",
        "Worked with cross teams for seamless operations and problem-solving",
        "Monitored network performance to ensure there were no intermittent performances in the infrastructure",
        "Documented incident reports and provided network status to Manager and Chief Technology Officer",
        "Trained and mentored junior NOC engineers to enhance team skills"
      ]
    },
    {
      year: "2025",
      title: "AWS re/Start Program Graduate",
      description: "Graduating from the AWS re/Start program was a transformative experience to expand my skills set. Over several months, I immersed myself in cloud fundamentals, hands-on labs, and real-world projects, collaborating with passionate peers and expert instructors. The program not only boosted my technical skills but also gave me the confidence to tackle new challenges and pursue a career in the cloud industry.",
      highlights: [
        "Cloud fundamentals and hands-on labs",
        "Real-world AWS projects and collaboration",
        "Enhanced technical skills and confidence"
      ]
    // 
    //  isActive: true
    // 
    },
    {
      year: "2025",
      title: "DevOps Engineer",
      description: "After the program and some self studies, I transitioned into a DevOps Engineer role at Hexcode Technologies, where I apply my knowledge of cloud computing, automation, and continuous integration/continuous deployment (CI/CD) practices to streamline development workflows and enhance operational efficiency.",
      highlights: [
        "Designing scalable cloud solutions",
        "Automating workflows and solving real-world problems",
        "Collaborating on challenging projects"
      ]
    }
  ];

  const certifications = [
    { 
      name: "AWS Cloud Practitioner", 
      icon: Award,
      url: "https://www.credly.com/badges/eff8b4dd-42ef-4d81-a48c-2c3973f041d0/public_url",
      image: "https://images.credly.com/size/680x680/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png"
    },
    { 
      name: "AWS re/Start Graduate", 
      icon: Trophy,
      url: "https://www.credly.com/badges/9be95740-840d-4497-a959-37621354d1c5/public_url",
      image: "https://images.credly.com/size/680x680/images/44e2c252-5d19-4574-9646-005f7225bf53/image.png"
    },
    { 
      name: "AWS Cloud Quest Practitioner", 
      icon: Star,
      url: "https://www.credly.com/badges/d3025ad1-67e4-4e17-9faf-55f499e5a4d0/public_url",
      image: "https://images.credly.com/size/680x680/images/30816e43-2550-4e1c-be22-3f03c5573bb9/blob"
    },
    { 
      name: "Automation with Ansible", 
      icon: Briefcase,
      url: "/LabEx-Ansible.png",
      image: "/LabEx-Ansible.png"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className={`
        flex min-h-screen items-center justify-center p-8
        transition-all duration-1000 ease-out
        ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}>
        <div className="glass rounded-3xl p-12 md:p-16 max-w-6xl w-full
                        shadow-2xl border border-border/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 
                          rounded-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 
                          rounded-3xl opacity-30 animate-gradient-shift blur-sm -z-10" />
          <ProfileSection />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" aria-labelledby="projects-title" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2
              id="projects-title"
              className="mx-auto mb-6 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text
                         text-center text-4xl font-bold tracking-tight text-transparent md:mb-10 md:text-5xl"
            >
              Projects
            </h2>
          </ScrollReveal>

          <div className="space-y-8">
            {projects.map((project) => (
              <ScrollReveal key={project.title}>
                <ProjectCard {...project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-8 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 
                          bg-gradient-to-r from-primary via-accent to-primary 
                          bg-clip-text text-transparent">
              Timeline / Career Journey
            </h2>
          </ScrollReveal>
          
          <div className="space-y-8">
            {timelineData.map((item, index) => (
              <ScrollReveal key={index} delay={index * 300} direction="left">
                <TimelineItem {...item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" aria-labelledby="skills-title" className="px-5 py-12 sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2
              id="skills-title"
              className="mx-auto mb-6 w-fit bg-gradient-to-r from-primary to-accent bg-clip-text
                         text-4xl font-bold tracking-tight text-transparent md:mb-10 md:text-5xl"
            >
              Skills
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <SkillCard />
          </ScrollReveal>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-8 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 
                          bg-gradient-to-r from-primary via-accent to-primary 
                          bg-clip-text text-transparent">
              Certifications & Awards
            </h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              return (
                <ScrollReveal key={index} delay={index * 150} direction="up">
                  <a 
                    href={cert.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <Card className="text-center p-8 bg-card/80 backdrop-blur-sm border-border/20 
                                    hover:border-primary/30 transition-all duration-500 hover:shadow-2xl 
                                    hover:shadow-primary/10 hover:-translate-y-2 transform-gpu">
                      <CardContent className="space-y-4">
                        {cert.image ? (
                          <div className="mx-auto w-16 h-16 rounded-2xl overflow-hidden">
                            <img 
                              src={cert.image} 
                              alt={cert.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center 
                                          group-hover:bg-primary/20 transition-colors duration-300">
                            <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                          </div>
                        )}
                        <h3 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors duration-300">
                          {cert.name}
                        </h3>
                      </CardContent>
                    </Card>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal direction="up">
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 text-center border-t border-border/20">
        <ScrollReveal>
          <p className="text-muted-foreground">
            © 2024 Kyaw Soe Thet. Built on AWS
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
