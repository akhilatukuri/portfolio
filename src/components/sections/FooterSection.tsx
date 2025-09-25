import { Mail, Linkedin, Github, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import resumeImage from "@/assets/resume-latest.jpg";

const FooterSection = () => {
  return (
    <footer className="bg-secondary/20 border-t border-border/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left Side - Name and Description */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Sri Bala Sai Akhil Atukuri
            </h3>
            <p className="text-muted-foreground mb-4">
              Aspiring Data Analyst specializing in ML for Healthcare
            </p>
            <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground">
              <span>asbsakhil64@gmail.com</span>
              <span className="hidden sm:inline">•</span>
              <a 
                href="https://www.linkedin.com/in/sri-bala-sai-akhil-atukuri-3107232b0" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                LinkedIn Profile
              </a>
              <span className="hidden sm:inline">•</span>
              <a 
                href="https://github.com/Saiakhil9042" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Right Side - Download Resume */}
          <div className="flex flex-col items-center gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="default" 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] p-2">
                <div className="w-full h-full flex items-center justify-center">
                  <img
                    src={resumeImage}
                    alt="Sri Bala Sai Akhil Atukuri Resume"
                    className="w-full h-auto max-h-[85vh] object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="mailto:asbsakhil64@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/sri-bala-sai-akhil-atukuri-3107232b0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://github.com/Saiakhil9042"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2025 Sri Bala Sai Akhil Atukuri. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;