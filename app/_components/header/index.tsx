"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./header.module.css";

export default function Header() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState({ name: "", email: "" });
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const handleSignInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignInData({ ...signInData, [e.target.name]: e.target.value });
  };

  const handleSignUpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignUpData({ ...signUpData, [e.target.name]: e.target.value });
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Sign In:", signInData);
    // Set user profile with email as username
    const username = signInData.email.split("@")[0];
    setUserProfile({ name: username, email: signInData.email });
    setIsLoggedIn(true);
    setShowSignIn(false);
    setSignInData({ email: "", password: "" });
    alert("Sign In successful!");
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpData.password !== signUpData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Sign Up:", signUpData);
    // Set user profile with the provided name
    setUserProfile({ name: signUpData.name, email: signUpData.email });
    setIsLoggedIn(true);
    setShowSignUp(false);
    setSignUpData({ name: "", email: "", password: "", confirmPassword: "" });
    alert("Sign Up successful!");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile({ name: "", email: "" });
    setShowProfileMenu(false);
  };

  return (
    <>
      <header className={styles.navigationBar}>
        {/* The logo is now a Link to the homepage */}
        <Link 
          href="/" 
          className={styles.logo} 
          style={{ textDecoration: 'none', color: 'white' }}
        >
          Urban Health Navigator
        </Link>
        
        <nav>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/map">Map</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </nav>
        <div className={styles.navButtons}>
          {isLoggedIn ? (
            <div className={styles.profileSection}>
              <button 
                className={styles.profileBtn}
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <svg className={styles.profileIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9 9a1 1 0 11-2 0 1 1 0 012 0zm6 0a1 1 0 11-2 0 1 1 0 012 0zm-3 4h.01" />
                </svg>
                <span className={styles.username}>{userProfile.name}</span>
              </button>
              
              {showProfileMenu && (
                <div className={styles.profileMenu}>
                  <div className={styles.profileMenuHeader}>
                    <p className={styles.profileMenuName}>{userProfile.name}</p>
                    <p className={styles.profileMenuEmail}>{userProfile.email}</p>
                  </div>
                  <button 
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                  >
                    <svg className={styles.logoutIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button className={styles.signUpBtn} onClick={() => setShowSignUp(true)}>Sign Up</button>
              <button className={styles.signInBtn} onClick={() => setShowSignIn(true)}>Sign In</button>
            </>
          )}
        </div>
      </header>

      {/* Sign In Modal */}
      {showSignIn && (
        <div className={styles.modalOverlay} onClick={() => setShowSignIn(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Sign In</h2>
              <button className={styles.closeBtn} onClick={() => setShowSignIn(false)}>✕</button>
            </div>
            <form onSubmit={handleSignInSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="signInEmail">Email</label>
                <input
                  type="email"
                  id="signInEmail"
                  name="email"
                  value={signInData.email}
                  onChange={handleSignInChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="signInPassword">Password</label>
                <input
                  type="password"
                  id="signInPassword"
                  name="password"
                  value={signInData.password}
                  onChange={handleSignInChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className={styles.submitBtn}>Sign In</button>
              <p className={styles.switchForm}>
                Don't have an account? 
                <button 
                  type="button" 
                  onClick={() => { setShowSignIn(false); setShowSignUp(true); }}
                  className={styles.switchBtn}
                >
                  Sign Up
                </button>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignUp && (
        <div className={styles.modalOverlay} onClick={() => setShowSignUp(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Sign Up</h2>
              <button className={styles.closeBtn} onClick={() => setShowSignUp(false)}>✕</button>
            </div>
            <form onSubmit={handleSignUpSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="signUpName">Full Name</label>
                <input
                  type="text"
                  id="signUpName"
                  name="name"
                  value={signUpData.name}
                  onChange={handleSignUpChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="signUpEmail">Email</label>
                <input
                  type="email"
                  id="signUpEmail"
                  name="email"
                  value={signUpData.email}
                  onChange={handleSignUpChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="signUpPassword">Password</label>
                <input
                  type="password"
                  id="signUpPassword"
                  name="password"
                  value={signUpData.password}
                  onChange={handleSignUpChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={signUpData.confirmPassword}
                  onChange={handleSignUpChange}
                  placeholder="Confirm your password"
                  required
                />
              </div>
              <button type="submit" className={styles.submitBtn}>Sign Up</button>
              <p className={styles.switchForm}>
                Already have an account? 
                <button 
                  type="button" 
                  onClick={() => { setShowSignUp(false); setShowSignIn(true); }}
                  className={styles.switchBtn}
                >
                  Sign In
                </button>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}