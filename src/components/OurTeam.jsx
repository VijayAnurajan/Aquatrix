import React from "react";

const OurTeam = () => {
    return (
        <section id="ourteam" style={{ background: '#ffffff', padding: '50px 20px' }}>
            <div className="container" style={{ maxWidth: '1050px', margin: '0 auto' }}>
                <h2 className="text-center fw-bold blue-color mb-4">
                    Our Team
                </h2>

                <p className="text-justify mb-3 blue-color fs-6">
                    At Aquatrix, our team brings together creative vision and technical
                    expertise to design websites that truly represent the precision,
                    innovation, and standards of the water and wastewater treatment industry.
                </p>
                <p className="text-justify mb-3 blue-color fs-6">
                    With a deep understanding of engineering-driven sectors, our designers, developers,
                    and strategists work closely to create digital platforms that are not only visually
                    compelling but also highly functional and user-focused.
                </p>
                <p className="text-justify mb-3 blue-color fs-6">
                    Every project is handled with careful attention to detail, ensuring the final result
                    supports brand credibility, enhances user engagement, and drives business growth.
                </p>
                <p className="text-justify blue-color fs-6">
                    Our commitment to quality, combined with industry insight, allows us to transform
                    complex ideas into clear, impactful digital experiences.
                </p>
            </div>
        </section>
    );
};

export default OurTeam;
