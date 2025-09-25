import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Code, Users, Award, ExternalLink } from "lucide-react";
import sqlCert from "@/assets/sql-certificate.jpg";
import tableauCert from "@/assets/tableau-certificate.jpg";
import mlCert from "@/assets/ml-certificate.jpg";
import flaskCert from "@/assets/flask-certificate.jpg";

const SkillsSection = () => {
  const technicalSkills = {
    "Programming": ["Python", "SQL", "HTML", "CSS", "JavaScript"],
    "Data & Analytics": ["Tableau", "Microsoft Excel", "BI Tools"],
    "Machine Learning": ["TensorFlow (familiar)", "scikit-learn (familiar)", "Deep Learning models and concepts (familiar)"]
  };

  const softSkills = [
    { name: "Problem Solving", percentage: 95 },
    { name: "Communication", percentage: 85 },
    { name: "Teamwork", percentage: 90 },
    { name: "Adaptability", percentage: 88 },
    { name: "Critical Thinking", percentage: 92 }
  ];

  const certifications = [
    { 
      name: "Machine Learning using Python", 
      issuer: "Infosys Springboard", 
      year: "2025",
      image: mlCert,
      type: "image"
    },
    { 
      name: "Web API Development with Flask", 
      issuer: "Infosys Springboard", 
      year: "2025",
      image: flaskCert,
      type: "image"
    },
    { 
      name: "Data Visualization with Tableau", 
      issuer: "Infosys Springboard", 
      year: "2025",
      image: tableauCert,
      type: "image"
    },
    { 
      name: "SQL Case Study - SQL Workshop", 
      issuer: "Infosys Springboard", 
      year: "2025",
      image: sqlCert,
      type: "image"
    },
    { 
      name: "Data Analytics Essentials", 
      issuer: "Cisco", 
      year: "2025",
      url: "https://www.credly.com/badges/7fa2e916-17f6-49cf-bf13-baf95138caa0",
      type: "url"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">
            <span style={{color: 'hsl(199 89% 48%)'}}>Skills & Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-sky-blue mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and professional development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Technical Skills */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
                <Code className="w-6 h-6 mr-3 text-purple-primary" />
                Technical Skills
              </h3>
              
              <div className="space-y-8">
                {Object.entries(technicalSkills).map(([category, skills]) => (
                  <div key={category}>
                    <h4 className="text-lg font-semibold mb-4" style={{color: 'hsl(199 89% 48%)'}}>{category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge 
                          key={index}
                          variant="secondary"
                          className="bg-purple-primary/10 text-purple-primary hover:bg-purple-primary hover:text-white transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Soft Skills */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
                <Users className="w-6 h-6 mr-3 text-purple-primary" />
                Soft Skills
              </h3>
              
              <div className="space-y-6">
                {softSkills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-purple-primary font-semibold">{skill.percentage}%</span>
                    </div>
                    <Progress 
                      value={skill.percentage} 
                      className="h-2 bg-secondary"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certifications */}
        <Card className="bg-card border-border">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center">
              <Award className="w-6 h-6 mr-3 text-purple-primary" />
              Certifications & Training
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                cert.type === "image" ? (
                  <Dialog key={index}>
                    <DialogTrigger asChild>
                      <div className="flex items-start space-x-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
                        <div className="w-3 h-3 bg-purple-primary rounded-full mt-2 flex-shrink-0"></div>
                        <div className="space-y-1 flex-1">
                          <h4 className="font-semibold text-foreground">{cert.name}</h4>
                          <p className="text-purple-primary text-sm font-medium">{cert.issuer}</p>
                          <p className="text-muted-foreground text-sm">{cert.year}</p>
                        </div>
                        <div className="text-purple-primary text-xs">Click to view</div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0">
                      <img 
                        src={cert.image} 
                        alt={`${cert.name} Certificate`}
                        className="w-full h-auto"
                      />
                    </DialogContent>
                  </Dialog>
                ) : (
                  <a 
                    key={index}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-3 h-3 bg-purple-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div className="space-y-1 flex-1">
                      <h4 className="font-semibold text-foreground">{cert.name}</h4>
                      <p className="text-purple-primary text-sm font-medium">{cert.issuer}</p>
                      <p className="text-muted-foreground text-sm">{cert.year}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-purple-primary" />
                  </a>
                )
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SkillsSection;