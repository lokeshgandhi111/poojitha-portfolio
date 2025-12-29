import { Card } from "./ui/card";
import { GraduationCap, Palette } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 gradient-card shadow-soft hover:shadow-hover transition-smooth">
            <div className="flex items-start gap-4">
              <div className="p-3 gradient-primary rounded-lg">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-lg">B.Tech in Computer Science</h4>
                    <p className="text-muted-foreground">SRKR Engineering College</p>
                    <p className="text-sm text-muted-foreground">CGPA: 9.24 • 2022-2026</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Intermediate - MPC</h4>
                    <p className="text-muted-foreground">Aditya Junior College • 96.5%</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">High School</h4>
                    <p className="text-muted-foreground">St. Mary's High School • 95.6%</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 gradient-card shadow-soft hover:shadow-hover transition-smooth">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-accent rounded-lg">
                <Palette className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Passion & Creativity</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm a passionate Web Developer with strong interest in designing interactive, 
                  user-friendly, and visually appealing digital experiences. I enjoy turning ideas 
                  into reality through clean code, modern design, and thoughtful user experience.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Beyond coding, I enjoy creating arts and mandala designs, which inspire the 
                  creativity I bring into my web projects. My goal is to keep learning, innovate 
                  with design and technology, and build projects that make an impact.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
