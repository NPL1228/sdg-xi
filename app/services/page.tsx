import React from 'react';
import Image from 'next/image';
import styles from './services.module.css';

export default function ServicePage() {
  return (
    <div className={styles.pageContainer}>

      {/* --- Hero/Header Section --- */}
      <section className={styles.heroSection}>
        <Image
          src="/Pictures/building1.png" // Reusing the dark city image
          alt="Urban Health Navigator services header"
          layout="fill"
          objectFit="cover"
          quality={80}
          priority
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          {/*
            Integrating the provided heading:
            <h1 className="text-4xl font-bold">Our Services</h1>
          */}
          <h1>Our Services</h1>
        </div>
      </section>

      <main className={styles.mainContent}>

        {/* --- Services Description Section --- */}
        <section className={styles.servicesDescriptionSection}>
           {/* Integrating the provided introductory paragraph:
            <p className="text-lg">
              We provide real-time air quality and traffic data, as well as AI-powered insights to help you make informed decisions.
            </p>
            Note: The paragraph below is a more detailed version of the provided text, styled using the module CSS.
           */}
          <p>
            The Urban Health Navigator provides **real-time insights** to help you move through your city more safely and healthily. Our platform blends together air quality data, traffic information, and AI-powered analysis to give you a clearer understanding of your urban environment.
          </p>
          <p>
            We monitor key indicators such as **PM2.5, noise levels, and traffic congestion**, allowing you to see how conditions may affect your health. Our platform uses advanced algorithms to find **the healthiest route** for activities like your daily commute, exercise, driving, walking, or cycling. Our system also sends timely alerts when pollution levels rise or road conditions become risky, helping you make informed decisions wherever you are.
          </p>
          <p>
            Beyond individual guidance, Urban Health Navigator offers broader environmental insights by identifying hotspots, trends, and patterns within the city. These insights support community awareness, research, and urban planning efforts aimed at building healthier, more resilient cities.
          </p>
        </section>

        {/* --- User Guide Section --- */}
        <section className={styles.userGuideSection}>
          <h2 className={styles.userGuideHeading}>User Guide</h2>
          <div className={styles.userGuideGrid}>
            {/* Step 1: Get start */}
            <div className={styles.guideStep}>
              <h2>1. Get start</h2>
              <ul>
                <li>Allow location access</li>
                <li>Click Start to check an overview of air quality, traffic status, and environmental alerts in your area.</li>
              </ul>
            </div>

            {/* Step 2: Check Air Quality */}
            <div className={styles.guideStep}>
              <h2>2. Check Air Quality</h2>
              <ul>
                <li>Navigate to the **Air Pollution** section on the main dashboard.</li>
                <li>View real-time **PM2.5, PM10, and NO₂** levels along with a colour-coded Air Quality Index (AQI).</li>
                <li>Tap on any pollutant to see what it means and how it can affect your health.</li>
              </ul>
            </div>

            {/* Step 3: Monitor Traffic Conditions */}
            <div className={styles.guideStep}>
              <h2>3. Monitor Traffic Conditions</h2>
              <ul>
                <li>Go to the **Traffic** section.</li>
                <li>View real-time **congestion levels** highlighted on a city map.</li>
                <li>Tap on a location to see traffic speed, estimated delays, and accident reports (if available).</li>
                <li>Get alerts different routes to avoid heavy congestion.</li>
                <li>Open the **Route Planner** tool.</li>
                <li>Enter your destination or select one from your recent locations.</li>
                <li>Choose your mode of travel: driving, walking, or cycling.</li>
                <li>The system will suggest the **healthiest route** by considering pollution levels, noise, and traffic.</li>
                <li>Follow the recommended path or explore alternatives shown on the map.</li>
              </ul>
            </div>

            {/* Step 4: Need Help? */}
            <div className={styles.guideStep}>
              <h2>4. Need Help?</h2>
              <ul>
                <li>If you encounter any issues or have questions, contact us at our **contact center**. We're here to assist you.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2025 Urban Health Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
