import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Link
} from '@mui/material';

import HomeWorkIcon from '@mui/icons-material/HomeWork';
import PersonIcon from '@mui/icons-material/Person';

import styles from '../styles/Projects.module.css';

/* Tech Stack Component */
const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {

  /* YOUR PROJECTS */
  const projects = [
    {
      title: "Real Estate / Property Listing Website",
      description:
        "A responsive real estate website developed as a minor project. It displays residential plots and houses with price, location, images, and category-based filtering using JavaScript.",
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      icon: <HomeWorkIcon className={styles.icon} />,
      color: styles.blue
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A personal portfolio website showcasing my skills, projects, education, and contact details with modern UI, SEO optimization, and responsive layout.",
      tech: ['React', 'Material UI', 'CSS', 'SEO'],
      icon: <PersonIcon className={styles.icon} />,
      color: styles.green,
      link: "https://shibanandasahoo26-dot.github.io/Portfolio/"
    }
  ];

  const metaDescription =
    "Projects by Shibananda Sahoo including a Real Estate Property Listing Website and a Personal Portfolio Website built using modern web technologies.";

  return (
    <>
      <Helmet>
        <title>Projects | Shibananda Sahoo</title>

        <meta
          name="description"
          content={metaDescription}
        />

        <meta
          name="keywords"
          content="Shibananda Sahoo projects, real estate website project, property listing website, portfolio website, web development projects"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Projects | Shibananda Sahoo" />
        <meta
          property="og:description"
          content="Explore web development projects by Shibananda Sahoo including real estate and portfolio websites."
        />
        <meta property="og:url" content="https://shibanandasahoo26-dot.github.io/Portfolio/" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Projects | Shibananda Sahoo" />
        <meta
          property="twitter:description"
          content="Web development projects by Shibananda Sahoo including real estate and portfolio websites."
        />

        {/* Canonical */}
        <link
          rel="canonical"
          href="https://shibanandasahoo26-dot.github.io/Portfolio/"
        />

        <meta name="author" content="Shibananda Sahoo" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          My Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Academic and personal web development work
        </Typography>

        <Box className={styles.cards}>
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`${styles.card} ${project.color}`}
            >
              <CardContent>
                {project.icon}

                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>

                <Typography className={styles.text}>
                  {project.description}
                </Typography>

                <TechStack tech={project.tech} />

                {project.link && (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    className={styles.link}
                  >
                    Visit Portfolio
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default Projects;
