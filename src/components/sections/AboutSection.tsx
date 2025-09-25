import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Calendar, MapPin, Phone, User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* About Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-foreground">
                About <span className="text-purple-primary">Myself</span>
              </h2>
              <div className="w-16 h-1 bg-purple-primary"></div>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                I am a final-year Bachelor of Technology (Computer Science & Engineering) 
                specializing in Big Data Analytics (2022–2026). I am passionate about machine 
                learning, data analytics, and healthcare technology.
              </p>
              <p>
                As an aspiring Data Analyst with expertise in machine learning for healthcare, 
                I am committed to delivering data-driven insights and automating business 
                intelligence solutions. I build ML systems and analytics solutions that solve 
                real-world problems.
              </p>
              <p>
                My experience includes developing predictive analytics frameworks, creating 
                interactive dashboards, and implementing machine learning models with high 
                accuracy rates. I specialize in Python, SQL, machine learning algorithms, 
                and data visualization tools.
              </p>
            </div>
          </div>

          {/* Quick Facts & Education Cards */}
          <div className="space-y-8">
            {/* Quick Facts */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-purple-primary mb-6 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Quick Facts
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="w-5 h-5 text-purple-primary" />
                    <span className="text-foreground">B.Tech CSE, Big Data Analytics</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-purple-primary" />
                    <span className="text-foreground">Graduation: 2022–2026</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-purple-primary" />
                    <span className="text-foreground">Vadodara, Gujarat, India</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-purple-primary" />
                    <span className="text-foreground">+91 7207380330</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-purple-primary mb-6">Education</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-purple-primary rounded-full"></div>
                      <h4 className="font-semibold text-foreground">B.Tech in CSE — Big Data Analytics</h4>
                    </div>
                    <p className="text-purple-primary text-sm ml-5">2022–2026</p>
                    <p className="text-muted-foreground text-sm ml-5">
                      Specializing in machine learning and data analytics
                    </p>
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

export default AboutSection;