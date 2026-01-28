import './Service.css';

const Service = () => {
    const services = [
        {
    id: 1,
    title: 'MBBS',
    description: 'Undergraduate medical program focused on healthcare and clinical practice.',
    color: '#fbb034', // Same Yellow
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
    )
},
{
    id: 2,
    title: 'Arts & Science',
    description: 'Programs covering humanities, social sciences, and basic sciences.',
    color: '#00d280', // Same Green
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"></path>
        </svg>
    )
},
{
    id: 3,
    title: 'Computer Science',
    description: 'Focus on programming, software development, and computing fundamentals.',
    color: '#a06ee1', // Same Purple
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
    )
},
{
    id: 4,
    title: 'Artificial Intelligence',
    description: 'Advanced studies in machine learning, AI systems, and data-driven technologies.',
    color: '#ff4d1c', // Same Orange Red
    icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
    )
}

    ];

    return (
        <section className="service-section" id="services">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">We Provide The Best <span className="highlight">Services</span></h2>
                    <p className="section-subtitle">
                        Let us unleash the full potential of your business with our data driven strategies.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div className="service-card" key={service.id}>
                            <div
                                className="icon-wrapper"
                                style={{ backgroundColor: service.color }}
                            >
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <a href="#learn-more" className="read-more">Read more</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Service;
