export default function ProjectsSection() {
  const projects = [
    {
      title: "HireSphere",
      description: "AI-powered recruitment platform that automates resume analysis and provides tailored job recommendations using NLP and machine learning models.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["Python", "Flask", "TensorFlow", "React.js", "MongoDB"],
      period: "Feb 2025 - May 2025",
      featured: true,
      patent: true
    },
    {
      title: "Smart Waste Management System",
      description: "AI-powered waste classification platform using CNN models to categorize waste into recyclable, organic, hazardous, and general classes.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["Python", "TensorFlow", "FastAPI", "AWS"],
      period: "Jan 2024 - Mar 2024"
    },
    {
      title: "Real-Time Sign Language Recognition",
      description: "System to recognize and translate Indian Sign Language gestures into English using computer vision and machine learning with 91% accuracy.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["Python", "OpenCV", "MediaPipe", "TensorFlow"],
      period: "Sep 2024 - Nov 2024"
    },
    {
      title: "Administrative Management System",
      description: "Java-based system to streamline customer queries and automate routine tasks, achieving 50% reduction in response time.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["Java", "JDBC", "MySQL", "JavaScript"],
      period: "Sep 2023 - Oct 2023"
    }
  ];

  const getTagColor = (tag: string) => {
    const colors = {
      Python: "bg-blue-100 text-blue-800",
      Flask: "bg-green-100 text-green-800",
      TensorFlow: "bg-purple-100 text-purple-800",
      "React.js": "bg-yellow-100 text-yellow-800",
      MongoDB: "bg-red-100 text-red-800",
      FastAPI: "bg-green-100 text-green-800",
      AWS: "bg-orange-100 text-orange-800",
      OpenCV: "bg-green-100 text-green-800",
      MediaPipe: "bg-purple-100 text-purple-800",
      Java: "bg-red-100 text-red-800",
      JDBC: "bg-blue-100 text-blue-800",
      MySQL: "bg-green-100 text-green-800",
      JavaScript: "bg-yellow-100 text-yellow-800"
    };
    return colors[tag as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="projects-subtitle">
            Innovative solutions showcasing AI, machine learning, and full-stack development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-muted rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              data-testid={`project-${index}`}
            >
              <img
                src={project.image}
                alt={`${project.title} showcase`}
                className="w-full h-48 object-cover"
                data-testid={`project-image-${index}`}
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground" data-testid={`project-title-${index}`}>
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm" data-testid={`project-featured-${index}`}>
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`${getTagColor(tag)} px-2 py-1 rounded text-xs`}
                      data-testid={`project-tag-${index}-${tag.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground" data-testid={`project-period-${index}`}>
                    {project.period}
                  </span>
                  <div className="flex items-center space-x-2">
                    {project.patent && (
                      <div className="flex items-center space-x-1">
                        <i className="fas fa-file-alt text-amber-600" title="Patent Pending" data-testid={`project-patent-${index}`}></i>
                        <span className="text-xs text-amber-600 font-medium">Patent Pending</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
