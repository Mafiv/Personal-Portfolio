import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, LayoutDashboard } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      role: "Full Stack Developer",
      objectives:
        "Developed a comprehensive e-commerce solution for a private client, focusing on scalability and secure transaction handling.",
      skills: ["React", "Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS"],
      impact:
        "Delivered a production-ready platform with integrated cart, product management, and secure checkout workflows.",
      image: "/images/ecommerce.png",
      icon: <Layers className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      color: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "College Portal System",
      role: "Lead Developer",
      objectives:
        "Designed and implemented a web-based portal to streamline academic data management and student-staff interaction.",
      skills: ["React", "Node.js", "MongoDB", "Authentication", "System Design"],
      impact:
        "Enhanced data accessibility and administrative efficiency through a centralized dashboard and real-time updates.",
      image: "/images/college-portal.png",
      icon: (
        <LayoutDashboard className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      color: "bg-emerald-100 dark:bg-emerald-900/20",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2">Projects</h2>
        <p className="text-muted-foreground mb-8">
          Showcasing my design and development work
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className={`absolute top-4 left-4 p-2 rounded-lg ${project.color} backdrop-blur-sm`}>
                  {project.icon}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-sm text-primary font-medium">
                    {project.role}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Objectives</h4>
                    <p className="text-sm leading-relaxed">{project.objectives}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Skills Utilized</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="bg-secondary/50">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Impact</h4>
                    <p className="text-sm leading-relaxed">{project.impact}</p>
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
