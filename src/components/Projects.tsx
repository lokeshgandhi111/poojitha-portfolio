import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Fertix",
    description: "AI-driven system analyzing soil and weather data to recommend sustainable fertilizer usage and improve crop yield. Features a multilingual NLP chatbot for personalized farming support.",
    technologies: ["Python", "Flask", "MySQL", "JavaScript", "NLP"],
    link: "https://github.com/Pujitha-Akurathi/Fertix",
    highlights: [
      "Real-time soil analysis",
      "Multilingual chatbot support",
      "Sustainable farming recommendations"
    ]
  },
  {
    title: "Food Munch",
    description: "Full-stack food ordering platform with dynamic menus, cart features, and secure REST APIs. Built with modern web technologies for seamless user experience.",
    technologies: ["MongoDB", "Express", "React.js", "Node.js"],
    link: "https://github.com/Pujitha-Akurathi/Food_Munch",
    highlights: [
      "Dynamic menu management",
      "Secure authentication",
      "Responsive design"
    ]
  },
  {
    title: "AgroVision",
    description: "Computer vision model for leaf disease detection achieving 90%+ accuracy. Features real-time detection with optimized inference speed for better user experience.",
    technologies: ["Python", "TensorFlow", "OpenCV", "Streamlit"],
    link: "https://github.com/Pujitha-Akurathi/potato_leaf_diseases_detection",
    highlights: [
      "90%+ detection accuracy",
      "Real-time processing",
      "Interactive web interface"
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Showcasing innovative solutions across web development, AI/ML, and full-stack applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="p-6 gradient-card shadow-soft hover:shadow-hover transition-smooth group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-3">
                <Button size="sm" variant="outline" className="flex-1 group-hover:border-primary transition-smooth" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
                <Button size="sm" className="gradient-primary border-0" asChild>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
