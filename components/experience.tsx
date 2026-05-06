import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      title: "Fullstack Developer & Automation Specialist",
      company: "Freelance",
      period: "2023 - Present",
      description:
        "Architecting robust web applications and advanced automation workflows using n8n and Make.com. Focused on delivering scalable solutions that optimize business processes and enhance user engagement.",
    },
    {
      title: "Frontend Developer & UI/UX Designer",
      company: "Various Projects",
      period: "2022 - 2023",
      description:
        "Crafted intuitive user interfaces and responsive web applications. Specialized in bridging the gap between design aesthetics and technical implementation with a focus on clean, performant code.",
    },
  ];

  return (
    <section id="experience" className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2">Experience</h2>
        <p className="text-muted-foreground mb-8">My professional journey</p>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="border-none shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-medium">{exp.title}</h3>
                      {exp.company && (
                        <span className="text-muted-foreground">
                          at {exp.company}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {exp.period}
                    </p>
                    <p className="mt-3">{exp.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
