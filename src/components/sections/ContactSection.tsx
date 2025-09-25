import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [showThankYou, setShowThankYou] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show thank you message
    setShowThankYou(true);
    
    // Reset form
    setFormData({
      fullName: "",
      email: "",
      subject: "",
      message: ""
    });
    
    // Hide thank you message after 5 seconds
    setTimeout(() => {
      setShowThankYou(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-foreground">
            Get In <span className="text-purple-primary">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-purple-primary mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Want to reach out about a project, collaboration, or just want to say friendly 
            hello? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-foreground">Let's Connect</h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-primary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Email</h4>
                  <p className="text-muted-foreground">Send me an email</p>
                  <a 
                    href="mailto:asbsakhil64@gmail.com"
                    className="text-purple-primary hover:underline"
                  >
                    asbsakhil64@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-purple-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Phone</h4>
                  <p className="text-muted-foreground">Give me a call</p>
                  <a 
                    href="tel:+917207380330"
                    className="text-purple-primary hover:underline"
                  >
                    +91 7207380330
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-primary/10 rounded-lg flex items-center justify-center">
                  <Linkedin className="w-5 h-5 text-purple-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">LinkedIn</h4>
                  <p className="text-muted-foreground">Connect with me</p>
                  <a 
                    href="https://www.linkedin.com/in/sri-bala-sai-akhil-atukuri-3107232b0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-primary hover:underline"
                  >
                    linkedin.com/in/sri-bala-sai-akhil-atukuri-3107232b0
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-primary/10 rounded-lg flex items-center justify-center">
                  <Github className="w-5 h-5 text-purple-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">GitHub</h4>
                  <p className="text-muted-foreground">Check out my code</p>
                  <a 
                    href="https://github.com/Saiakhil9042"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-primary hover:underline"
                  >
                    github.com/Saiakhil9042
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Location</h4>
                  <p className="text-muted-foreground">Based in Vadodara, Gujarat</p>
                  <p className="text-purple-primary">Vadodara, Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                <Send className="w-5 h-5 mr-2 text-purple-primary" />
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-foreground">
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border focus:border-purple-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-secondary border-border focus:border-purple-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-foreground">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="bg-secondary border-border focus:border-purple-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project, question, or just say hello..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="bg-secondary border-border focus:border-purple-primary resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>

                {showThankYou && (
                  <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded-md">
                    <p className="text-green-800 text-center font-medium">
                      Thank You! Your message has been sent successfully.
                    </p>
                  </div>
                )}

                <p className="text-xs text-muted-foreground">
                  <strong>Privacy Notice:</strong> Your information will be kept confidential and used only to respond to your inquiry. I don't share personal data with third parties.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;