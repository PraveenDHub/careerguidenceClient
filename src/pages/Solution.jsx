import './Solution.css';

const Solution = () => {
  const steps = [
    {
      id: 1,
      title: 'Contact Us',
      description: 'Reach out via our simple form or a quick call.',
    },
    {
      id: 2,
      title: 'Career Consultation',
      description: 'Discuss your goals with our industry experts.',
    },
    {
      id: 3,
      title: 'Personalized Roadmap',
      description: 'Get a clear step-by-step plan for your future.',
    },
    {
      id: 4,
      title: 'Career Growth',
      description: 'Execute your plan and land your dream job.',
    },
  ];

  return (
    <section className="solution-section">
      <div className="container solution-container">
        
        {/* Left Side: Image Illustration */}
        <div className="solution-image-wrapper">
          {/* Decorative background shape can be added here if needed */}
          <img 
            src="https://img.freepik.com/free-vector/interaction-design-concept-illustration_114360-1284.jpg" 
            alt="Career Solutions Illustration" 
            className="solution-img" 
          />
          
          {/* 100% Success Rate Stats Badge */}
          <div className="stat-badge">
            <span className="stat-number">100%</span>
            <span className="stat-label">Success Rate</span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="solution-content">
          <div className="section-tag">Our Method</div>
          <h2 className="solution-title">Simple Career Solutions!</h2>
          
          <div className="steps-list">
            {steps.map((step) => (
              <div className="step-item" key={step.id}>
                <div className="step-number">{step.id}</div>
                <div className="step-details">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="solution-actions">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Read More</button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Solution;