import React from 'react';
import Image from 'next/image'; 
import Link from 'next/link'; 
import styles from './about.module.css'; 

export default function AboutPage() {
  return (
    <div className={styles.pageContainer}>
      
      {/* --- Hero Section --- */}
      <section className={styles.heroSection}>
        {/* Using Next.js Image for the background image for better performance and blurDataURL */}
        {/* Ensure your image is located at public/Pictures/building_dark.jpg */}
        <Image 
          src="/Pictures/building1.png" // Path to your hero background image
          alt="Modern city building at night"
          layout="fill" // Makes the image fill the parent container
          objectFit="cover" // Covers the section without distorting
          quality={80} // Adjust quality as needed
          priority // Prioritize loading for LCP
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div> {/* Dark overlay */}
        <div className={styles.heroContent}>
          <h1>About Us</h1>
          <p>We are a team of passionate developers and data scientists dedicated to improving urban health.</p>
        </div>
      </section>

      <main className={styles.mainContent}> {/* Added mainContent wrapper */}
        {/* --- Mission and Vision Section --- */}
        <section className={styles.missionVisionSection}>
          <div className={styles.missionImageContainer}>
            {/* Ensure your image is located at public/Pictures/meeting.jpg */}
            <Image
              src="/Pictures/team1.png" // Path to your meeting image
              alt="Team meeting in a modern office"
              width={500} // Set appropriate width based on design
              height={450} // Set appropriate height based on design
              objectFit="cover"
              className={styles.missionImage}
            />
          </div>
          <div className={styles.missionText}>
            <h2>Our Mission and Vision</h2>
            <p>Our mission is to empower citizens with the data and tools they need to make informed decisions about their health and well-being. We believe that by increasing access to real-time information about air quality and traffic congestion, we can help create healthier, more sustainable cities for everyone.</p>
          </div>
        </section>

        {/* --- Meet Our Team Section --- */}
        <section className={styles.teamSection}>
          <h2 className={styles.teamHeading}>Meet our team</h2>
          <p className={styles.teamDescription}>
            Meet our experienced management team, leading the way for a staff of 100+. Each brings a unique perspective to our team formation, but a shared company. This just one of the reasons our company is certified as a Great Place to Work.
          </p>
          <div className={styles.teamGrid}>
            {/* Team Member 1 */}
            <div className={styles.teamMember}>
              {/* Ensure your image is located at public/Pictures/amy.jpg */}
              <Image 
                src="/Pictures/profile1.png" 
                alt="Amy Samantha" 
                width={200} 
                height={200} 
                className={styles.memberPhoto} 
              />
              <h3>Amy Samantha</h3>
              <p>CEO</p>
            </div>
            {/* Team Member 2 */}
            <div className={styles.teamMember}>
              {/* Ensure your image is located at public/Pictures/james.jpg */}
              <Image 
                src="/Pictures/profile2.png" 
                alt="James Leonard" 
                width={200} 
                height={200} 
                className={styles.memberPhoto} 
              />
              <h3>James Leonard</h3>
              <p>CTO</p>
            </div>
            {/* Team Member 3 */}
            <div className={styles.teamMember}>
              {/* Ensure your image is located at public/Pictures/marianna.jpg */}
              <Image 
                src="/Pictures/profile3.png" 
                alt="Marianna Janna" 
                width={200} 
                height={200} 
                className={styles.memberPhoto} 
              />
              <h3>Marianna Janna</h3>
              <p>CCO</p>
            </div>
            {/* Team Member 4 */}
            <div className={styles.teamMember}>
              {/* Ensure your image is located at public/Pictures/marcel.jpg */}
              <Image 
                src="/Pictures/profile4.png" 
                alt="Marcel Lee" 
                width={200} 
                height={200} 
                className={styles.memberPhoto} 
              />
              <h3>Marcel Lee</h3>
              <p>CFO</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer should generally be in app/layout.tsx for consistency */}
      <footer className={styles.footer}>
        <p>&copy; 2025 Urban Health Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
