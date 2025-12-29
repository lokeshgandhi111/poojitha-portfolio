import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Python Project for Data Science",
    issuer: "IBM (Coursera)",
    link: "https://www.coursera.org/account/accomplishments/verify/5W45983QTODQ"
  },
  {
    title: "Pragati Pathway to Future - Cohort 5",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1uQ98svyV9QAD46TuMf38yUgsDOpXEHDW/view"
  },
  {
    title: "SQL and PostgreSQL for Beginners",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/12kcjfqSIF_CMYUAuaDvcYT1SX4PYOusH/view"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Certifications</h2>
          <div className="w-20 h-1 gradient-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="p-6 gradient-card shadow-soft hover:shadow-hover transition-smooth group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <Award className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-smooth">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
                <Button size="sm" variant="outline" className="mt-auto group-hover:border-primary transition-smooth" asChild>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Certificate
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

export default Certifications;
