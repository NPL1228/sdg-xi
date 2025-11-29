import React from 'react';
import Link from 'next/link';
import styles from './contact.module.css';

export default function ContactPage() {
  return (
    <div className={styles.pageContainer}>
      
      {/* Header removed from here - it should be in app/layout.tsx now */}

      <main>
        {/* Hero Section */}
        <section 
          className={styles.heroSection} 
          style={{ backgroundImage: "url('/Pictures/building1.png')", 
            backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className={styles.heroContent}>
            <h1>CONTACT US</h1>
            <p>Contact us to learn more about what we implement for you and the earth.</p>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className={styles.contactInfoSection}>
          <div className={styles.contactDetailsGrid}>
            <p>Email: <span className={styles.detailValue}>urbanhealth@gmail.com</span></p>
            <p>Tel: <span className={styles.detailValue}>(+60) 12-5489623</span></p>

            <div className={styles.officeHours}>
              <p>Office Hour:</p>
              <p>Monday-Friday: 9am - 5pm</p>
              <p>Saturday-Sunday: 10am - 3pm</p>
            </div>

            <div className={styles.feedback}>
              <p className={styles.feedbackLink}>Feedback: 
                <a href="https://googleform.com/dkcaJdh25d" target="_blank" rel="noopener noreferrer">
                  https://googleform.com/dkcaJdh25d
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Meet Us Section */}
        <section className={styles.meetUsSection}>
          <h2>MEET US IN PERSON</h2>
          <div className={styles.meetUsContent}>
            <div className={styles.officeImage}>
              {/* Using standard img tag for simplicity */}
              <img src="/Pictures/building2.png" alt="Urban Health Navigator Office Building" />
            </div>
            <div className={styles.officeAddress}>
              <p>Urban Health Navigator Company (Malaysia)</p><br/>
              <p>Unit 15-B, Level 15, Axiom Corporate Tower,</p>
              <p>Jalan PJS 8/29, Bandar Sunway,</p>
              <p>46150 Petaling Jaya, Selangor, Malaysia.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>&copy; 2025 Urban Health Navigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
