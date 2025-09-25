import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, MapPin, Calendar, Star } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">
            <span className="text-purple-primary">Education</span>
          </h2>
          <div className="w-16 h-1 bg-purple-primary mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic journey in the field of data science and technology
          </p>
        </div>

        <div className="flex justify-center">
          <div className="space-y-8 max-w-2xl">
            <h3 className="text-2xl font-semibold text-foreground flex items-center">
              <GraduationCap className="w-6 h-6 mr-3 text-purple-primary" />
              Education
            </h3>

            {/* B.Tech */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <Badge className="bg-purple-primary/10 text-purple-primary">
                      IN PROGRESS
                    </Badge>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      2022–2026
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-foreground">
                      B.Tech in Computer Science & Engineering
                    </h4>
                    <p className="text-purple-primary font-semibold">
                      Specialization: Big Data Analytics
                    </p>
                  </div>

                  <p className="text-muted-foreground">
                    Specializing in machine learning, data analytics, and big data processing 
                    technologies. Coursework includes advanced algorithms, database systems, 
                    and AI applications.
                  </p>

                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-purple-primary" />
                    <span className="text-foreground font-medium">Academic Excellence</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EducationSection;
