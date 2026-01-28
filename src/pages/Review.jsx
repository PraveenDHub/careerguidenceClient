import { useRef } from 'react';
import './Review.css';

const Review = () => {
    const scrollRef = useRef(null);

    const testimonials = [
        {
    id: 1,
    name: 'Arun Kumar',
    role: 'Managing Director',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKQZC__cqxmH6kvYFmeRMD3-Y0gDMxkfZ3cg&s',
    text: 'SkillUp Tech Solution provides excellent training with strong practical exposure. The teaching style is very clear and helpful for students from Tamil Nadu.',
    rating: 5
},
{
    id: 2,
    name: 'Priya Sundar',
    role: 'HR Manager',
    image: 'https://img.freepik.com/free-photo/woman-doing-close-up-photoshoot-studio_53876-14476.jpg?semt=ais_hybrid&w=740&q=80',
    text: 'The courses are well structured and easy to understand. Trainers give individual attention and guide students properly for career growth.',
    rating: 5
},
{
    id: 3,
    name: 'Karthik Raj',
    role: 'Software Developer',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFMv3xXUWQ_UymielHwEcjmvimnByuE_ohtw&s',
    text: 'I joined SkillUp Tech Solution as a fresher. The real-time project training and mentorship helped me gain confidence and job-ready skills.',
    rating: 5
},
{
    id: 4,
    name: 'Meenakshi Devi',
    role: 'Training Coordinator',
    image: 'https://media.licdn.com/dms/image/v2/D5603AQG2sP4_7bvFAw/profile-displayphoto-shrink_200_200/B56ZfLibfPHQAc-/0/1751466496072?e=2147483647&v=beta&t=va8bwU0Tvg9a00T8SQXROfoEPP2vzLf8tb-0mH7XrI0',
    text: 'This institute understands the mindset of Tamil Nadu students and provides both technical training and career guidance in a supportive environment.',
    rating: 4
}

    ];

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const { scrollLeft, scrollWidth, clientWidth } = current;
            const scrollAmount = 300; // Width of card + gap

            if (direction === 'left') {
                if (scrollLeft === 0) {
                    // If at start, jump to end
                    current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
                } else {
                    current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                }
            } else {
                // Check if we are near the end (allow a small buffer of 1px)
                if (scrollLeft + clientWidth >= scrollWidth - 1) {
                    // If at end, jump to start
                    current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                }
            }
        }
    };

    return (
        <div className="agency-wrapper">

            {/* --- Section 1: Our Agency --- */}
            <section className="container agency-section">
                <div className="agency-content">
                    <h2 className="section-title text-left">Our <span className="highlight">Agency</span></h2>
                    <p className="agency-description">
                        Welcome to SkillUp Tech solutions, your destination for all IT needs. 
                        From final year projects to comprehensive training, we offer diverse solutions.
                         Our seasoned professionals ensure unparalleled results, exceeding expectations. 
                         Specializing in graphic design, we elevate brands' visual identities.
                          Internship programs provide hands-on experience,
                           while career guidance leads to success. With a passion for innovation, Skill Up transforms ideas into reality, your trusted partner in the digital landscape.



                    </p>
                    <button className="btn-primary">Read more</button>
                </div>

                <div className="agency-image">
                    {/* Placeholder for the dashed background charts elements */}
                    <div className="floating-chart chart-1"></div>
                    <div className="floating-chart chart-2"></div>
                    <img
                        src="https://img.freepik.com/free-vector/data-extraction-concept-illustration_114360-4766.jpg"
                        alt="Agency Analytics Illustration"
                    />
                </div>
            </section>

            {/* --- Section 2: What Clients Say (Reviews) --- */}
            <section className="reviews-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">What <span className="highlight">Clients</span> Say!</h2>
                        <p className="section-subtitle">
                            See How Our Digital Marketing Agency Helped Clients Achieve Their Goals
                        </p>
                    </div>

                    <div className="reviews-slider-container">
                        <button className="nav-btn prev" onClick={() => scroll('left')}>&#8249;</button>

                        <div className="reviews-grid" ref={scrollRef}>
                            {testimonials.map((item) => (
                                <div className="review-card" key={item.id}>
                                    <div className="review-header">
                                        <img src={item.image} alt={item.name} className="reviewer-img" />
                                        <div className="reviewer-info">
                                            <h4 className="reviewer-name">{item.name}</h4>
                                            <span className="reviewer-role">{item.role}</span>
                                        </div>
                                    </div>
                                    <p className="review-text">{item.text}</p>
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`star ${i < item.rating ? 'filled' : ''}`}>&#9733;</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="nav-btn next" onClick={() => scroll('right')}>&#8250;</button>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Review;