import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4">
            Let's connect and discuss how we can work together
          </p>
        </div>

        <Card className="p-8 md:p-12 gradient-card shadow-soft">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:pujitha.akurathi05@gmail.com" 
                     className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-smooth group">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary transition-smooth">
                      <Mail className="w-5 h-5 group-hover:text-primary-foreground" />
                    </div>
                    <span>pujitha.akurathi05@gmail.com</span>
                  </a>
                  <a href="tel:7207460614" 
                     className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-smooth group">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary transition-smooth">
                      <Phone className="w-5 h-5 group-hover:text-primary-foreground" />
                    </div>
                    <span>+91 7207460614</span>
                  </a>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="p-3 rounded-full bg-primary/10">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span>Palakollu, Andhra Pradesh</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Connect on Social Media</h4>
                <div className="flex gap-4">
                  <Button size="lg" className="gradient-primary border-0" asChild>
                    <a href="https://github.com/Pujitha-Akurathi" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5 mr-2" />
                      GitHub
                    </a>
                  </Button>
                  <Button size="lg" className="gradient-primary border-0" asChild>
                    <a href="https://www.linkedin.com/in/pujitha-akurathi-b192a4303" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 flex flex-col justify-center">
              <h4 className="text-xl font-bold mb-4">Currently Open To</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-primary">▸</span>
                  <span>Full-time opportunities</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">▸</span>
                  <span>Internship positions</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">▸</span>
                  <span>Freelance projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">▸</span>
                  <span>Collaborative opportunities</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
