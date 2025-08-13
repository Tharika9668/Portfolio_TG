export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" data-testid="hero-title">
              Hi, I'm <span className="text-primary">Tharika Ganesan</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl text-muted-foreground mb-6 font-medium" data-testid="hero-subtitle">
              Computer Science Student & Technology Enthusiast
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl" data-testid="hero-description">
              B.Tech Computer Science student at SRM University with a passion for technology, problem-solving, and building innovative solutions. Currently working as a Research Intern at IIT Madras.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
                data-testid="button-contact"
              >
                Get In Touch
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-border text-foreground px-8 py-3 rounded-lg hover:border-primary hover:text-primary transition-all duration-300"
                data-testid="button-projects"
              >
                View My Work
              </button>
            </div>
            <div className="flex justify-center lg:justify-start space-x-6 mt-8">
              <a
                href="https://www.linkedin.com/in/tharika-g-a8a37b251/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-2xl"
                data-testid="link-linkedin"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://github.com/Tharika9668"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors text-2xl"
                data-testid="link-github"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="mailto:tharikaganesan2005@gmail.com"
                className="text-muted-foreground hover:text-destructive transition-colors text-2xl"
                data-testid="link-email"
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          <div className="relative animate-fade-in">
            <img
              src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Professional workspace with laptop and code"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg animate-float">
              <i className="fas fa-code text-2xl"></i>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-lg animate-float" style={{ animationDelay: '1s' }}>
              <i className="fas fa-brain text-primary text-2xl"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
