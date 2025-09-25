import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, Calendar, CheckCircle, TrendingUp } from "lucide-react";
import parkinsonsImage from "@/assets/parkinsons-project.jpg";
import salesDashboardImage from "@/assets/sales-dashboard-project.jpg";
import customerAnalysisImage from "@/assets/customer-analysis-project.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Parkinson's Disease Prediction using Machine Learning",
      category: "Machine Learning Project",
      duration: "Jul 2024 – Aug 2024",
      description: "Predictive framework for early detection of Parkinson's using vocal biomarkers. Implemented and tuned Logistic Regression, Decision Tree, KNN, XGBoost.",
      achievements: [
        "Achieved up to 95% accuracy with KNN and 94.8% with XGBoost",
        "Classified patients based on vocal biomarkers from public datasets",
        "Implemented and optimized multiple ML algorithms"
      ],
      techStack: ["Python", "scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Seaborn"],
      status: "completed",
      image: parkinsonsImage,
      details: {
        overview: "This project focuses on developing an early detection system for Parkinson's Disease using machine learning techniques applied to vocal biomarkers. The system analyzes speech patterns to identify early signs of the disease.",
        methodology: "Utilized a comprehensive dataset containing vocal measurements from healthy individuals and Parkinson's patients. Applied multiple supervised learning algorithms including Logistic Regression, Decision Trees, K-Nearest Neighbors, and XGBoost to build robust prediction models.",
        results: "Achieved exceptional performance with KNN reaching 95% accuracy and XGBoost achieving 94.8% accuracy. The models demonstrated strong ability to differentiate between healthy individuals and those with Parkinson's Disease.",
        impact: "This research contributes to early diagnosis capabilities in healthcare, potentially improving patient outcomes through timely intervention and treatment planning."
      }
    },
    {
      title: "Sales Performance Dashboard",
      category: "Data Analysis & Visualization", 
      duration: "Feb 2025 – May 2025",
      description: "Processed raw sales data using SQL; created Tableau dashboards showcasing KPIs, improving sales analysis efficiency.",
      achievements: [
        "Improved sales analysis efficiency by 40%",
        "Created interactive visualizations for revenue trends",
        "Implemented automated reporting features"
      ],
      techStack: ["SQL", "Tableau", "Microsoft Excel", "Data Visualization"],
      status: "completed",
      image: salesDashboardImage,
      details: {
        overview: "Designed and developed comprehensive sales performance dashboards to provide real-time insights into business metrics and trends. The project involved processing large volumes of sales data and creating intuitive visualizations.",
        methodology: "Extracted and cleaned raw sales data using advanced SQL queries. Designed interactive Tableau dashboards featuring key performance indicators, trend analysis, and drill-down capabilities for detailed exploration.",
        results: "Successfully improved sales analysis efficiency by 40% through automated reporting and real-time data visualization. Created multiple dashboard views for different stakeholder needs including executive summaries and detailed operational reports.",
        impact: "Enabled data-driven decision making across sales teams, improved forecasting accuracy, and provided actionable insights for revenue optimization strategies."
      }
    },
    {
      title: "Customer Behavior Analysis",
      category: "Data Analysis & ML",
      duration: "Oct 2024 – Dec 2024", 
      description: "Performed segmentation and cohort analysis with Python and SQL; provided actionable insights to boost customer retention.",
      achievements: [
        "Identified key customer segments for targeted marketing",
        "Provided actionable insights to boost customer retention by 25%",
        "Developed predictive models for customer lifetime value"
      ],
      techStack: ["Python", "SQL", "Pandas", "Matplotlib", "Seaborn"],
      status: "completed",
      image: customerAnalysisImage,
      details: {
        overview: "Conducted in-depth analysis of customer behavior patterns to identify segments and improve retention strategies. The project combined statistical analysis with machine learning techniques to extract meaningful insights.",
        methodology: "Applied customer segmentation techniques using RFM analysis, cohort analysis, and clustering algorithms. Utilized Python for data processing and statistical analysis, with SQL for data extraction from customer databases.",
        results: "Successfully identified 5 distinct customer segments with unique behavioral patterns. Developed retention strategies that resulted in a 25% improvement in customer retention rates and increased customer lifetime value.",
        impact: "Provided marketing teams with data-driven customer personas, enabled personalized marketing campaigns, and contributed to significant improvements in customer satisfaction and business revenue."
      }
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">
            Featured <span className="text-tech-primary">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-tech-primary mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore my recent work in machine learning, healthcare analytics, and data-driven solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card border-border hover:border-tech-primary/50 transition-all duration-300 group overflow-hidden">
              <CardContent className="p-0 space-y-0">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent"></div>
                </div>
                
                <div className="p-6 space-y-6">
                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-tech-primary bg-tech-primary/10">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.duration}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        {project.status === "completed" ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <TrendingUp className="w-4 h-4 text-tech-primary" />
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-foreground group-hover:text-tech-primary transition-colors">
                      {project.title}
                    </h3>

                    <Badge variant="outline" className="text-tech-primary border-tech-primary/30">
                      {project.category}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    {project.achievements.slice(0, 2).map((achievement, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-tech-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground">Tech Stack:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map((tech, idx) => (
                        <Badge 
                          key={idx} 
                          variant="secondary" 
                          className="text-xs bg-tech-primary/10 text-tech-primary hover:bg-tech-primary hover:text-white transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.techStack.length > 4 && (
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-tech-primary/10 text-tech-primary"
                        >
                          +{project.techStack.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full border-tech-primary/30 text-tech-primary hover:bg-tech-primary hover:text-white transition-all duration-300"
                      >
                        View Details
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-primary">
                          {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-lg text-muted-foreground">
                          {project.duration} • {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6 mt-6">
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Project Overview</h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {project.details.overview}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Methodology</h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {project.details.methodology}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Key Results & Achievements</h4>
                          <p className="text-muted-foreground leading-relaxed mb-3">
                            {project.details.results}
                          </p>
                          <ul className="space-y-2">
                            {project.achievements.map((achievement, achievementIndex) => (
                              <li key={achievementIndex} className="flex items-start gap-2">
                                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Impact & Significance</h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {project.details.impact}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold mb-3 text-foreground">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="bg-primary/10 text-primary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;