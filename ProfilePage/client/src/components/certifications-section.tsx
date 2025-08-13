export default function CertificationsSection() {
  const certifications = [
    {
      title: "AWS Machine Learning Foundation",
      issuer: "AWS Academy",
      icon: "fab fa-aws",
      iconColor: "text-orange-600",
      bgColor: "bg-orange-100",
      date: "Feb 2024",
      link: "https://drive.google.com/file/d/1YrxClg5s5LGCH45qT46mJV1vS9Zcq1hi/view?usp=sharing",
      credentialId: ""
    },
    {
      title: "Fortinet Certified Associate Cybersecurity",
      issuer: "Fortinet",
      icon: "fas fa-shield-alt",
      iconColor: "text-red-600",
      bgColor: "bg-red-100",
      date: "Jun 2025 - Jun 2027",
      link: "https://drive.google.com/file/d/1DNxbdCeImPkI3R7ff2JlnwLT0dmoAL19/view?usp=sharing",
      credentialId: "4537895803TG"
    },
    {
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      icon: "fas fa-network-wired",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
      date: "Nov 2024",
      link: "https://drive.google.com/file/d/10QF6IcOG_osb8SDB9AZscda74QeOshA2/view?usp=sharing",
      credentialId: ""
    },
    {
      title: "DBMS Course",
      issuer: "Scaler Topics",
      icon: "fas fa-database",
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
      date: "Feb 2024",
      link: "https://drive.google.com/file/d/1Dm0vTphnPRCEqKZKLshLTAlkDpjitn2r/view?usp=sharing",
      credentialId: ""
    },
    {
      title: "Reinforcement Learning Onramp",
      issuer: "MathWorks (MATLAB)",
      icon: "fas fa-brain",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
      date: "Mar 2024",
      link: "https://drive.google.com/file/d/1CsLkHgsM_9XFGG5RdRwV7Waz8HK82oPq/view?usp=sharing",
      credentialId: ""
    },
    {
      title: "5G Network Fundamentals",
      issuer: "Coursera",
      icon: "fas fa-signal",
      iconColor: "text-indigo-600",
      bgColor: "bg-indigo-100",
      date: "May 2025",
      link: "https://drive.google.com/file/d/16tzoGZE3uVrGkFzSM82dQPc3uZqUYAMy/view",
      credentialId: ""
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="certifications-title">
            Certifications
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="certifications-subtitle">
            Continuous learning and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer block"
              data-testid={`certification-${index}`}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 ${cert.bgColor} rounded-lg flex items-center justify-center mr-4`}>
                  <i className={`${cert.icon} ${cert.iconColor} text-xl`} data-testid={`certification-icon-${index}`}></i>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground" data-testid={`certification-title-${index}`}>
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`certification-issuer-${index}`}>
                    {cert.issuer}
                  </p>
                </div>
                <i className="fas fa-external-link-alt text-muted-foreground text-sm"></i>
              </div>
              <div className="space-y-2">
                <span 
                  className={`inline-block ${cert.bgColor} px-3 py-1 rounded-full text-sm font-medium`}
                  data-testid={`certification-date-${index}`}
                >
                  {cert.date}
                </span>
                {cert.credentialId && (
                  <p className="text-xs text-muted-foreground">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

            </a>
          ))}
        </div>
        

      </div>
    </section>
  );
}
