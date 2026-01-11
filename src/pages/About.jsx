import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Shibananda Sahoo | Web Development Intern</title>

        <meta
          name="description"
          content="Learn about Shibananda Sahoo, a Web Development Intern at AediaX Tech Private Limited and a student at Gangadhar Meher University, with skills in frontend development and modern web technologies."
        />

        <meta
          name="keywords"
          content="Shibananda Sahoo, Web Development Intern, Frontend Developer, React Developer, GM University Student, AediaX Tech Intern, Web Developer India"
        />

        <meta name="author" content="Shibananda Sahoo" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Shibananda Sahoo" />
        <meta
          property="og:description"
          content="Web Development Intern at AediaX Tech Private Limited and student at Gangadhar Meher University."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Shibananda Sahoo Portfolio" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shibananda Sahoo | Web Development Intern" />
        <meta
          name="twitter:description"
          content="Frontend-focused Web Development Intern passionate about modern web technologies."
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>

        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Shibananda Sahoo
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          Web Development Intern · AediaX Tech Private Limited
        </Typography>

        {/* Biography */}
        <Typography id={styles.bioPara1} className={styles.bio}>
          Shibananda Sahoo is a Web Development Intern at AediaX Tech Private Limited
          and a student at Gangadhar Meher University. He is passionate about building
          responsive, user-friendly web applications using modern frontend technologies.
        </Typography>

        <Typography id={styles.bioPara2} className={styles.bio}>
          His core interests include HTML, CSS, JavaScript, React, and UI-focused
          problem solving. As an intern, he actively works on improving real-world
          web projects, learning industry best practices, and writing clean,
          maintainable code.
        </Typography>

        <Typography id={styles.bioPara3} className={styles.bio}>
          Shibananda believes in continuous learning and practical exposure.
          He aims to grow as a professional frontend developer while contributing
          effectively to team-based software projects and scalable web solutions.
        </Typography>

        {/* Cards */}
        <Box id={styles.cardsWrapper} className={styles.cardContainer}>

          {/* Professional Role */}
          <Card id={styles.professionalRoleCard} className={styles.card}>
            <CardContent>
              <Typography
                id={styles.professionalRoleTitle}
                variant="h6"
                className={styles.cardTitle}
              >
                Professional Role
              </Typography>

              <Typography
                id={styles.professionalRoleText}
                className={styles.cardText}
              >
                Shibananda Sahoo currently works as a Web Development Intern at
                AediaX Tech Private Limited, where he contributes to frontend
                development tasks, UI improvements, and web-based solutions
                using modern JavaScript frameworks and tools.
              </Typography>

              <Typography id={styles.professionalRoleLinks} className={styles.links}>
                <Link
                  href="mailto:shibanandasahoo26@gmail.com"
                >
                  Email
                </Link>
                {' '}·{' '}
                <Link
                  href="https://www.linkedin.com/in/shibananda-sahoo-69b253377"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </Link>
              </Typography>
            </CardContent>
          </Card>

          {/* Academic Background */}
          <Card id={styles.academicCard} className={styles.card}>
            <CardContent>
              <Typography
                id={styles.academicTitle}
                variant="h6"
                className={styles.cardTitle}
              >
                Academic Background
              </Typography>

              <Typography
                id={styles.academicText}
                className={styles.cardText}
              >
                Shibananda is pursuing his undergraduate studies at
                Gangadhar Meher University. His academic focus complements
                his practical learning in web development, software fundamentals,
                and problem-solving skills.
              </Typography>
            </CardContent>
          </Card>

          {/* Values & Interests */}
          <Card id={styles.familyCard} className={styles.card}>
            <CardContent>
              <Typography
                id={styles.familyTitle}
                variant="h6"
                className={styles.cardTitle}
              >
                Values & Interests
              </Typography>

              <Typography
                id={styles.familyText1}
                className={styles.cardText}
              >
                Shibananda values discipline, consistency, and ethical learning.
                He believes strong fundamentals and teamwork are key to long-term
                success in the technology field.
              </Typography>

              <Typography
                id={styles.familyText2}
                className={styles.cardText}
              >
                Outside of academics and development work, he is interested in
                learning new technologies, improving design sense, and exploring
                opportunities that enhance both technical and professional growth.
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;
