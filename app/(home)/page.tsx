import Link from "next/link";
import Image from "next/image"; // For optimized images
import styles from "./home.module.css"; // Import the CSS Module

export default function Home() {
  return (
    <div className={styles.pageContainer}> {/* Apply overall page styling */}
      <main>
        {/* --- Hero Section --- */}
        <section className={styles.heroSection}>
          {/* Background Image using Next.js Image component */}
          <Image src="/Pictures/earth.png" alt="Planet Earth at night" layout="fill" objectFit="cover" quality={80}
            priority className={styles.heroBackgroundImage} />
          <div className={styles.heroOverlay}></div> {/* Dark overlay for text readability */}

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Understand Your City,
              <span className={styles.heroSubtitle}>Improve Your Well-being.</span>
            </h1>
            <p className={styles.heroDescription}>
              Air pollution and traffic congestion are serious challenges to urban health.
              Fine particulate matter (PM2.5) from vehicle emissions affects respiratory and cardiovascular health.
              Traffic congestion increases stress and accident risk. Our platform delivers real-time data
              and AI-powered insights to help you navigate your city more safely, easily, and healthily.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/map" className={styles.getStartedButton}>Get Started</Link>
              <Link href="/about" className={styles.learnMoreButton}>Learn More</Link>
            </div>
          </div>
        </section>

        {/* --- Importance of Urban Health Section --- */}
        <section className={styles.urbanHealthSection}>
          <div className={styles.urbanHealthImageContainer}>
            <Image
              src="/Pictures/health.png"
              alt="Healthy"
              width={800}
              height={700}
              objectFit="cover"
              className={styles.urbanHealthImage}
            />
          </div>
          <div className={styles.urbanHealthText}>
            <div className={styles.urbanTextContainer}>
              <h2>Importance of Urban Health</h2>
              <p>
                Urban health refers to the physical, mental, and social well-being of people living in cities. It focuses on how urban environments, such as air quality, noise levels, green spaces, and public services affect human health.
              </p>
              <p>
                It is crucial because cities often concentrate risks like air pollution from transportation and industrial activities, and can impact residents' quality of life and long-term health. Promoting urban health supports sustainable growth by creating cleaner, safer, and more livable environments, which is especially vital for vulnerable populations, including children, the elderly, and those with chronic illnesses.
              </p>
              <p>
                By prioritizing urban health, cities can boost well-being, resilience, and a higher overall standard of living for their communities.
              </p>
            </div>
          </div>
        </section>

        {/* --- Air Pollution Section --- */}
        <section className={styles.airPollutionSection}>
          <div className={styles.airPollutionContentWrapper}> {/* NEW Wrapper */}
            <div className={styles.airPollutionText}>
              <h2>Air Pollution</h2>
              <p>
                Air pollution in urban areas, primarily caused by vehicle emissions, industrial activities, and construction, poses significant health risks. Harmful substances such as fine particulate matter (PM2.5), nitrogen dioxide, and carbon monoxide can penetrate deep into the lungs and enter the bloodstream, leading to serious health issues, including respiratory diseases, cardiovascular problems, and increased stress and anxiety.
              </p>
              <p>
                Traffic congestion further worsens air quality, creating a cycle where heavy traffic not only contributes to pollution but also heightens the risk of accidents and affects the overall well-being of city residents. As cities grow, addressing air pollution becomes essential for protecting public health and ensuring a safer, healthier urban environment.
              </p>
            </div>
            <div className={styles.airPollutionImageContainer}>
              <Image
                src="/Pictures/air pollution.png"
                alt="Air Pollution"
                width={750} 
                height={500} 
                objectFit="cover"
                className={styles.airPollutionImage}
              />
            </div>
          </div> {/* END of NEW Wrapper */}
        </section>
      </main>

      {/* Footer component (should be in app/layout.tsx for global consistency) */}
      <footer className={styles.footer}>
        <p>&copy; 2025 Urban Health Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
