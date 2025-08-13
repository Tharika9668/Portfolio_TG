export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="experience-title">
            Experience
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="experience-subtitle">
            Building expertise through hands-on research and development
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-foreground" data-testid="experience-role">
                  Research Intern
                </h3>
                <h4 className="text-xl text-primary font-medium" data-testid="experience-company">
                  IIT Madras
                </h4>
                <p className="text-muted-foreground" data-testid="experience-location">
                  Chennai, India
                </p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium" data-testid="experience-duration">
                  Jun 2025 - Present
                </span>
              </div>
            </div>
            
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=300"
              alt="Advanced computing and graph optimization research"
              className="w-full h-48 object-cover rounded-lg mb-6"
              data-testid="experience-image"
            />
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3" data-testid="experience-point-1">
                <i className="fas fa-search text-primary mt-1"></i>
                <p className="text-muted-foreground">
                  Conducting research on efficient application image management in edge computing under the guidance of Prof. Rupesh Nasre, IIT Madras
                </p>
              </div>
              <div className="flex items-start space-x-3" data-testid="experience-point-2">
                <i className="fas fa-project-diagram text-primary mt-1"></i>
                <p className="text-muted-foreground">
                  Implementing graph-based optimization techniques (Vertex Cover) to enhance resource allocation and reduce processing time
                </p>
              </div>
              <div className="flex items-start space-x-3" data-testid="experience-point-3">
                <i className="fas fa-chart-line text-primary mt-1"></i>
                <p className="text-muted-foreground">
                  Performing code analysis and performance profiling to identify optimization opportunities
                </p>
              </div>
              <div className="flex items-start space-x-3" data-testid="experience-point-4">
                <i className="fas fa-cogs text-primary mt-1"></i>
                <p className="text-muted-foreground">
                  Contributing to scalable, high-performance computing solutions aligned with emerging industry needs
                </p>
              </div>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-2">
              {["Graph Optimization", "Edge Computing", "Performance Analysis", "Research"].map((tag) => (
                <span
                  key={tag}
                  className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm"
                  data-testid={`experience-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
