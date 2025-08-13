export default function VolunteeringSection() {
  const activities = [
    {
      text: "Supported community welfare initiatives benefiting over 150 individuals across multiple social impact programs",
      icon: "fas fa-users"
    },
    {
      text: "Packaged and distributed groceries to differently abled individuals, ensuring fair and efficient allocation",
      icon: "fas fa-box"
    },
    {
      text: "Organized and distributed school supplies to underserved students, improving educational access",
      icon: "fas fa-graduation-cap"
    },
    {
      text: "Participated in community tree-planting drive, promoting environmental sustainability",
      icon: "fas fa-tree"
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="volunteering-title">
            Community Impact
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="volunteering-subtitle">
            Giving back to society through meaningful volunteer work
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-muted rounded-xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-foreground" data-testid="volunteering-role">
                  Volunteer
                </h3>
                <h4 className="text-xl text-green-600 font-medium" data-testid="volunteering-organization">
                  Vairam Foundation
                </h4>
                <p className="text-muted-foreground" data-testid="volunteering-program">
                  Economic Empowerment Initiative
                </p>
              </div>
              <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mt-4 md:mt-0" data-testid="volunteering-duration">
                Jun 2024 - Jul 2024
              </span>
            </div>
            
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=300"
              alt="Community service and volunteer work helping others"
              className="w-full h-48 object-cover rounded-lg mb-6"
              data-testid="volunteering-image"
            />
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {activities.map((activity, index) => (
                <div key={index} className="space-y-4">
                  <div className="flex items-start space-x-3" data-testid={`volunteering-activity-${index}`}>
                    <i className={`${activity.icon} text-green-600 mt-1`}></i>
                    <p className="text-muted-foreground">{activity.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-card p-4 rounded-lg">
              <p className="text-muted-foreground italic" data-testid="volunteering-quote">
                "Implemented a labeling and inventory system to enhance distribution efficiency and engaged community members in awareness sessions on environmental conservation and social inclusion."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
