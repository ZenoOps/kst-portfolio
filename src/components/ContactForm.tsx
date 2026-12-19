import { useState } from "react";
import { AnimatedButton } from "./AnimatedButton";
import { ContactVerification } from "./ContactVerification";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { profile } from "@/lib/profile";

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim();
const contactEndpoint = siteKey ? "/api/contact" : import.meta.env.VITE_CONTACT_ENDPOINT;

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState("");
  const [challenge, setChallenge] = useState(0);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || (siteKey && !token)) return;

    if (!contactEndpoint) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
      const body = encodeURIComponent(`${formData.message}\r\n\r\n${formData.name}\r\n${formData.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(siteKey ? { ...formData, token } : formData),
        signal: AbortSignal.timeout(35000),
      });

      // A missing Pages Function can return the SPA's index.html with HTTP 200.
      const result = siteKey ? await response.json() : null;
      if (!response.ok || (siteKey && result?.ok !== true)) {
        const reason = result?.error;
        toast({
          title: "Message not sent",
          description: reason === "invalid"
            ? "Check your name, email address and message."
            : reason === "verification"
              ? "Complete the new verification and try again."
              : "The contact form is unavailable. Please email me directly.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message Sent! ✨",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast({
        title: "Couldn't confirm delivery",
        description: "Your message is still here. You can also email me directly.",
        variant: "destructive",
      });
    } finally {
      if (siteKey) {
        // Turnstile tokens can only be verified once.
        setToken("");
        setChallenge((value) => value + 1);
      }
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-border/20 
                     hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Mail className="w-6 h-6 text-primary animate-bounce" />
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent 
                                bg-clip-text text-transparent">
            Get In Touch
          </CardTitle>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-primary">
            <Mail size={16} aria-hidden="true" />
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="inline-flex items-center gap-2 hover:text-primary">
            <Phone size={16} aria-hidden="true" />
            {profile.phone}
          </a>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Name
              </Label>
              <Input
                id="name"
                name="name"
                maxLength={100}
                autoComplete="name"
                disabled={isSubmitting}
                value={formData.name}
                onChange={handleChange}
                required
                className="border-border/30 focus:border-primary/50 transition-colors duration-300"
                placeholder="Your name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                maxLength={254}
                autoComplete="email"
                disabled={isSubmitting}
                value={formData.email}
                onChange={handleChange}
                required
                className="border-border/30 focus:border-primary/50 transition-colors duration-300"
                placeholder="your.email@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              maxLength={4000}
              disabled={isSubmitting}
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="border-border/30 focus:border-primary/50 transition-colors duration-300 resize-none"
              placeholder="Write your message here..."
            />
          </div>
          
          {siteKey && <ContactVerification key={challenge} siteKey={siteKey} onToken={setToken} />}
          {!contactEndpoint && (
            <p className="text-sm text-muted-foreground text-center">
              You can review and send your message in your email app.
            </p>
          )}
          <AnimatedButton variant="hero" className="w-full" type="submit"
                          disabled={isSubmitting || Boolean(siteKey && !token)}>
            <Send size={20} className={isSubmitting ? "animate-bounce" : ""} />
            {!contactEndpoint ? "Open Email App" : isSubmitting ? "Sending..." : "Send Message"}
          </AnimatedButton>
        </form>
      </CardContent>
    </Card>
  );
};
