// App.tsx

import React, { useState } from 'react';
import './App.css';

import { createClient } from '@supabase/supabase-js';

// SUPABASE
const supabaseUrl = 'https://wleyoeyecsmhlbyuwhje.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndsZXlvZXllY3NtaGxieXV3aGplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzOTg2NjUsImV4cCI6MjA5NDk3NDY2NX0.EVBmpWiAfFIEhWe03PzT8NBAY_DI_5njwnvsNUjPTsY';

const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);

interface Achievement {
  id: number;
  title: string;
  description: string;
  year: string;
  icon: string;
}

interface Skill {
  id: number;
  name: string;
  icon: string;
}

const App: React.FC = () => {
  const [isFollowing, setIsFollowing] =
    useState(false);

  const [activeInfoTab, setActiveInfoTab] =
    useState<
      | 'about'
      | 'achievements'
      | 'experience'
      | 'skills'
    >('about');

  const [isMessageModalOpen, setIsMessageModalOpen] =
    useState(false);

  const [emailInput, setEmailInput] =
    useState('');

  const [messageInput, setMessageInput] =
    useState('');

  const [messageStatus, setMessageStatus] =
    useState<
      'idle' | 'sending' | 'sent'
    >('idle');

  // PROFILE
  const profile = {
    username: 'Zaldy Domato',
    name: 'Doms',

    bio:
      '🎓 Diploma in Information Technology\n💻 Still Learning\n🌍 Taga Ocoy\n📩 zmdomato.student@asiancollege.edu.ph',

    profilePic: '/image.png',

    postsCount: 48,
    followersCount: 3247,
    followingCount: 428,

    website: 'www.zaldyportfolio.com',
  };

  // SKILLS
  const skills: Skill[] = [
    {
      id: 1,
      name: 'CSS',
      icon: 'fab fa-css3-alt',
    },

    {
      id: 2,
      name: 'HTML',
      icon: 'fab fa-html5',
    },

    {
      id: 3,
      name: 'JavaScript',
      icon: 'fab fa-js-square',
    },

    {
      id: 4,
      name: 'PHP',
      icon: 'fab fa-php',
    },

    {
      id: 5,
      name: 'TypeScript',
      icon: 'devicon-typescript-plain',
    },
  ];

  // ACHIEVEMENTS
  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'freeCodeCamp',

      description:
        'Legacy Responsive Web Design V8 Certificate',

      year: '2025',
      icon: '⭐',
    },

    {
      id: 2,
      title: 'freeCodeCamp',

      description:
        'Front-End Development Libraries V8',

      year: '2025',
      icon: '⭐',
    },

    {
      id: 3,
      title: 'National Certificate III',

      description:
        'EVENTS MANAGEMENT SERVICES NC III',

      year: '2024',
      icon: '⭐',
    },
  ];

  // EXPERIENCE
  const experiences = [
    {
      id: 1,

      role: 'Technical Support',

      company: 'Infocom Inspiro',

      period: '2025',

      description:
        'Troubleshooting computer-related issues.',
    },

    {
      id: 2,

      role: 'Barangay Staff - SIL',

      company: 'Barangay Poblacion',

      period: '2024',

      description:
        'Encoding and preparing barangay certificates.',
    },
  ];

  // FOLLOW
  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  // OPEN MODAL
  const handleOpenMessageModal = () => {
    setIsMessageModalOpen(true);

    setEmailInput('');
    setMessageInput('');

    setMessageStatus('idle');
  };

  // CLOSE MODAL
  const handleCloseMessageModal = () => {
    setIsMessageModalOpen(false);
  };

  // SEND MESSAGE TO SUPABASE
  const handleSendMessage = async () => {
    if (
      !emailInput.trim() ||
      !messageInput.trim()
    ) {
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput)) {
      alert('Please enter a valid email');
      return;
    }

    setMessageStatus('sending');

    const { error } = await supabase
      .from('messages')
      .insert([
        {
          email: emailInput,
          message: messageInput,
        },
      ]);

    if (error) {
      console.error(error);

      alert('Failed to send message');

      setMessageStatus('idle');

      return;
    }

    setMessageStatus('sent');

    setTimeout(() => {
      handleCloseMessageModal();
    }, 2000);
  };

  return (
    <div className="ig-portfolio">
      {/* HEADER */}
      <header className="ig-header">
        <div className="ig-header-content">
          <h1 className="ig-logo">
            <i className="fab fa-instagram"></i>{' '}
            xyzaldyyy
          </h1>

          <div className="ig-header-icons">
            <i className="far fa-heart"></i>

            <i className="far fa-paper-plane"></i>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="ig-main">
        {/* PROFILE */}
        <div className="ig-profile">
          <div className="ig-profile-top">
            {/* PROFILE PIC */}
            <div className="ig-profile-pic">
              <img
                src={profile.profilePic}
                alt="Profile"
              />

              <div className="ig-story-ring"></div>
            </div>

            {/* PROFILE INFO */}
            <div className="ig-profile-info">
              <div className="ig-profile-actions">
                <div className="animated-name-container">
                  <h2 className="animated-name">
                    {profile.username}
                  </h2>

                  <div className="name-underline"></div>
                </div>

                <button
                  className={`ig-follow-btn ${
                    isFollowing
                      ? 'following'
                      : ''
                  }`}
                  onClick={handleFollow}
                >
                  {isFollowing
                    ? 'Following'
                    : 'Follow'}
                </button>

                <button
                  className="ig-message-btn"
                  onClick={
                    handleOpenMessageModal
                  }
                >
                  Message
                </button>
              </div>

              {/* STATS */}
              <div className="ig-stats">
                <div>
                  <strong>
                    {profile.postsCount}
                  </strong>{' '}
                  posts
                </div>

                <div>
                  <strong>
                    {profile.followersCount.toLocaleString()}
                  </strong>{' '}
                  followers
                </div>

                <div>
                  <strong>
                    {profile.followingCount.toLocaleString()}
                  </strong>{' '}
                  following
                </div>
              </div>

              {/* BIO */}
              <div className="ig-bio">
                <div className="ig-fullname">
                  {profile.name}
                </div>

                <div className="ig-bio-text">
                  {profile.bio
                    .split('\n')
                    .map((line, i) => (
                      <div key={i}>
                        {line}
                      </div>
                    ))}
                </div>

                <a
                  href={`https://${profile.website}`}
                  className="ig-website"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🔗 {profile.website}
                </a>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div className="ig-tabs">
            <button
              className={`ig-tab ${
                activeInfoTab === 'about'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveInfoTab('about')
              }
            >
              <i className="fas fa-user"></i>
              ABOUT
            </button>

            <button
              className={`ig-tab ${
                activeInfoTab ===
                'achievements'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveInfoTab(
                  'achievements'
                )
              }
            >
              <i className="fas fa-trophy"></i>
              ACHIEVEMENTS
            </button>

            <button
              className={`ig-tab ${
                activeInfoTab ===
                'experience'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveInfoTab(
                  'experience'
                )
              }
            >
              <i className="fas fa-briefcase"></i>
              EXPERIENCE
            </button>

            <button
              className={`ig-tab ${
                activeInfoTab ===
                'skills'
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                setActiveInfoTab(
                  'skills'
                )
              }
            >
              <i className="fas fa-code"></i>
              SKILLS
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="ig-content-section">
          {/* ABOUT */}
          {activeInfoTab === 'about' && (
            <div className="about-card fade-in">
              <h3>About Me</h3>

              <p>
                I'm currently a student with
                passion for learning and
                self-improvement.
              </p>
            </div>
          )}

          {/* ACHIEVEMENTS */}
          {activeInfoTab ===
            'achievements' && (
            <div className="achievements-grid fade-in">
              {achievements.map(
                (achievement) => (
                  <div
                    className="achievement-card"
                    key={achievement.id}
                  >
                    <div className="achievement-icon">
                      {achievement.icon}
                    </div>

                    <div className="achievement-year">
                      {achievement.year}
                    </div>

                    <h4>
                      {achievement.title}
                    </h4>

                    <p>
                      {
                        achievement.description
                      }
                    </p>
                  </div>
                )
              )}
            </div>
          )}

          {/* EXPERIENCE */}
          {activeInfoTab ===
            'experience' && (
            <div className="timeline fade-in">
              {experiences.map((exp) => (
                <div
                  className="timeline-item"
                  key={exp.id}
                >
                  <div className="timeline-content">
                    <div className="timeline-period">
                      {exp.period}
                    </div>

                    <h4>{exp.role}</h4>

                    <div className="timeline-company">
                      {exp.company}
                    </div>

                    <p>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SKILLS */}
          {activeInfoTab === 'skills' && (
            <div className="skills-section fade-in">
              <div className="skills-header">
                <i className="fas fa-code"></i>

                <h3>My Skills</h3>

                <p>
                  Technologies and languages
                  I'm learning
                </p>
              </div>

              <div className="skills-grid">
                {skills.map((skill) => (
                  <div
                    className="skill-card"
                    key={skill.id}
                  >
                    <i
                      className={skill.icon}
                    ></i>

                    <span>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <footer className="ig-footer">
          <div className="ig-footer-links">
            <a href="#">
              About
            </a>

            <a href="https://www.facebook.com/zaldy.domato">
              Facebook
            </a>

            <a href="https://github.com/Domato-hash">
              GitHub
            </a>
          </div>

          <p>
            © 2025 zaldy.domato • All rights
            reserved
          </p>
        </footer>
      </main>

      {/* MESSAGE MODAL */}
      {isMessageModalOpen && (
        <div
          className="message-modal-overlay"
          onClick={
            handleCloseMessageModal
          }
        >
          <div
            className="message-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="message-modal-header">
              <h3>
                Send a Message to{' '}
                {profile.name}
              </h3>

              <button
                className="message-modal-close"
                onClick={
                  handleCloseMessageModal
                }
              >
                ✕
              </button>
            </div>

            {messageStatus === 'sent' ? (
              <div className="message-success">
                <h2>
                  Message Sent!
                </h2>
              </div>
            ) : (
              <>
                <div className="message-modal-body">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="message-email-input"
                    value={emailInput}
                    onChange={(e) =>
                      setEmailInput(
                        e.target.value
                      )
                    }
                  />

                  <textarea
                    className="message-input"
                    placeholder="Write your message..."
                    rows={5}
                    value={messageInput}
                    onChange={(e) =>
                      setMessageInput(
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="message-modal-footer">
                  <button
                    className="message-send-btn"
                    onClick={
                      handleSendMessage
                    }
                  >
                    {messageStatus ===
                    'sending'
                      ? 'Sending...'
                      : 'Send Message'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;