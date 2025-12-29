import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code2, Database, Palette, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "bg-primary",
    skills: ["Python", "C++", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "Technical Skills",
    icon: Database,
    color: "bg-primary",
    skills: ["MySQL", "React.js", "Responsive Web Design", "AWS (Basics)", "Figma"]
  },
  {
    title: "Tools & Design",
    icon: Palette,
    color: "bg-accent",
    skills: ["Figma", "Git", "TensorFlow", "OpenCV", "Streamlit"]
  },
  {
    title: "Soft Skills",
    icon: Users,
    color: "bg-accent",
    skills: ["Communication", "Adaptability", "Teamwork", "Fast Learner", "Time Management", "Flexibility"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="p-8 gradient-card shadow-soft hover:shadow-hover transition-smooth animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`${category.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <Badge key={i} variant="secondary" 
                           className="text-sm py-2 px-4 bg-background hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
