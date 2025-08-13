export default function AboutSection() {
  const skills = [
    {
      category: "Programming",
      icon: "fas fa-code",
      iconColor: "text-primary",
      bgColor: "bg-primary/10",
      skills: ["Python", "Java", "C++", "C"]
    },
    {
      category: "Web Development",
      icon: "fas fa-globe",
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
      skills: ["React.js", "Flask", "Next.js"]
    },
    {
      category: "AI/ML",
      icon: "fas fa-brain",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
      skills: ["TensorFlow", "NLP", "OpenCV"]
    },
    {
      category: "Data & Analytics",
      icon: "fas fa-database",
      iconColor: "text-orange-600",
      bgColor: "bg-orange-100",
      skills: ["SQL", "MongoDB", "Power BI", "Tableau"]
    },
    {
      category: "Business Analysis",
      icon: "fas fa-chart-line",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
      skills: ["Jira", "Excel", "Agile", "Process Analysis"]
    }
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="about-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="about-subtitle">
            Passionate about leveraging technology to solve real-world problems through innovative AI solutions and robust software development.
          </p>
          
          {/* Academic Achievement Highlights */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className="text-center p-6 bg-primary/10 rounded-xl border-2 border-primary/20" data-testid="highlight-cgpa">
              <div className="text-4xl font-bold text-primary mb-2">8.8/10</div>
              <div className="text-muted-foreground font-medium">Current CGPA</div>
            </div>
            <div className="text-center p-6 bg-primary/10 rounded-xl border-2 border-primary/20" data-testid="highlight-graduation">
              <div className="text-4xl font-bold text-primary mb-2">2026</div>
              <div className="text-muted-foreground font-medium">Expected Graduation</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="AI and machine learning development"
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground" data-testid="about-journey-title">
              My Journey
            </h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="about-description-1">
              As a B.Tech Computer Science Engineering student at SRM University with a strong CGPA of 8.8/10, I'm dedicated to building a robust foundation in software development by mastering both theoretical concepts and practical applications.
            </p>
            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-lg mt-6">
              <h4 className="text-lg font-semibold text-primary mb-3 flex items-center">
                <i className="fas fa-microscope mr-2"></i>
                IIT Madras Research Project
              </h4>
              <div className="space-y-3">
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Project Title:</strong> Efficient Application Image Management in Edge Computing using Graph-Based Optimization
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Research Supervisor:</strong> Prof. Rupesh Nasre - Department of Computer Science and Engineering, IIT Madras
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Research Methodology:</strong> Implemented advanced vertex cover algorithms and graph-based optimization techniques to address critical storage management challenges in distributed edge computing infrastructures. The research focuses on developing mathematical models for optimal resource allocation across geographically distributed edge nodes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Technical Implementation:</strong> Utilized Python for algorithm development, conducted extensive performance profiling using industry-standard tools, and developed custom graph theory applications for distributed systems optimization. Applied advanced data structures and algorithmic paradigms to solve NP-hard optimization problems.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Research Impact & Outcomes:</strong> The developed solution demonstrates significant improvements in processing efficiency (up to 40% reduction in access latency) and storage cost optimization (approximately 25% reduction in redundant storage). The scalable architecture supports dynamic load balancing and adaptive resource allocation in real-time edge computing scenarios.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Skills & Technologies:</strong> Advanced algorithm design, graph theory applications, distributed systems architecture, performance optimization, code analysis and profiling, mathematical modeling, Python programming, and research methodology.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center" data-testid="skills-title">
            Technical Skills
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <div key={skillGroup.category} className="bg-muted p-6 rounded-xl" data-testid={`skill-category-${index}`}>
                <h4 className="font-semibold text-foreground mb-4 flex items-center">
                  <i className={`${skillGroup.icon} ${skillGroup.iconColor} mr-2`}></i>
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`${skillGroup.bgColor} px-3 py-1 rounded-full text-sm font-medium`}
                      data-testid={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
