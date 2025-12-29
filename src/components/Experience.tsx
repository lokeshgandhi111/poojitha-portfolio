import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "SDE Intern",
    company: "Bluestock Fintech",
    period: "August 2024 - September 2024",
    description: [
      "Designed and implemented an ML-powered financial analysis dashboard by integrating APIs with React.js, MySQL, and Python",
      "Improved decision-making for stock investors through data-driven insights",
      "Ensured accuracy and scalability with database best practices and testing",
      "Delivered client-focused features in an agile environment"
    ],
    skills: ["ML", "UI/UX", "React.js", "Python", "MySQL"]
  },
  {
    role: "Web Development Intern",
    company: "MotionCut",
    period: "December 2024 - February 2025",
    description: [
      "Built 5 responsive web applications using HTML, CSS, JavaScript, and Bootstrap",
      "Documented features and testing scenarios to support maintainability and usability",
      "Improved UI/UX, increasing user engagement by 20%"
    ],
    skills: ["Web Development", "UI/UX", "HTML", "CSS", "JavaScript", "Bootstrap"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-8 gradient-card shadow-soft hover:shadow-hover transition-smooth animate-fade-up" 
                  style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                      <p className="text-lg text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-secondary px-4 py-2 rounded-full mt-2 md:mt-0 w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
