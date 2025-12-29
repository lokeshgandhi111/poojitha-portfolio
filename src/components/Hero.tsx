import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
	return (
		<section className="min-h-screen flex items-center justify-center gradient-hero px-4 py-20">
			<div className="container mx-auto max-w-6xl">
				<div className="grid md:grid-cols-2 gap-12 items-center">
					<div className="space-y-6 animate-fade-up">
						<div className="inline-block">
							<span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
								Full Stack Developer & AI/ML Enthusiast
							</span>
						</div>
						<h1 className="text-5xl md:text-6xl font-bold leading-tight">
							Hi, I'm Pujitha Akurathi
						</h1>
						<p className="text-xl text-muted-foreground leading-relaxed">
							A passionate Web Developer crafting interactive, user-friendly
							digital experiences. I turn ideas into reality through clean code,
							modern design, and thoughtful UX.
						</p>
						<div className="flex flex-wrap gap-4">
							<Button
								size="lg"
								className="gradient-primary border-0 shadow-hover transition-smooth hover:scale-105"
							>
								<a href="#projects" className="flex items-center gap-2">
									View Projects
								</a>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="transition-smooth hover:scale-105"
							>
								<a href="#contact" className="flex items-center gap-2">
									Get In Touch
								</a>
							</Button>
						</div>
						<div className="flex gap-4 pt-4">
							<a
								href="https://github.com/Pujitha-Akurathi"
								target="_blank"
								rel="noopener noreferrer"
								className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
							>
								<Github className="w-5 h-5" />
							</a>
							<a
								href="https://www.linkedin.com/in/pujitha-akurathi-b192a4303"
								target="_blank"
								rel="noopener noreferrer"
								className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
							>
								<Linkedin className="w-5 h-5" />
							</a>
							<a
								href="mailto:pujitha.akurathi05@gmail.com"
								className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
							>
								<Mail className="w-5 h-5" />
							</a>
							<a
								href="tel:7207460614"
								className="p-3 rounded-full bg-card hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
							>
								<Phone className="w-5 h-5" />
							</a>
						</div>
					</div>
					<div className="flex justify-center animate-fade-up">
						<div className="relative">
							<div className="absolute inset-0 gradient-primary rounded-full blur-3xl opacity-20 animate-float"></div>
							<img
								src={profileImage}
								alt="Pujitha Akurathi"
								className="relative rounded-full w-80 h-80 object-cover shadow-hover border-4 border-card"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
