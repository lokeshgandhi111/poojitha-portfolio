import { Card } from "./ui/card";
import { Trophy, Users } from "lucide-react";

const achievements = [
  {
    title: "Senior Body Member - ACE",
    icon: Users,
    description: "Directed a 24-member team to organize 10+ technical and outreach events, coordinating cross-functional teams, managing logistics, and engaging 200+ participants while demonstrating leadership, problem-solving, and communication skills."
  },
  {
    title: "Smart India Hackathon 2024 Participant",
    icon: Trophy,
    description: "Participated in SIH 2024 (college level), developing a sustainable fertilizer usage optimizer to promote eco-friendly practices, optimize resources, and enhance agricultural productivity."
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Achievements</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card key={index} className="p-8 gradient-card shadow-soft hover:shadow-hover transition-smooth animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                      <Icon className="w-8 h-8 text-accent-foreground" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{achievement.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
