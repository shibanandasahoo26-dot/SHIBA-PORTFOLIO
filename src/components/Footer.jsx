import React from 'react';
import { Box, Typography, Link, Tooltip } from '@mui/material';

import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

import styles from '../styles/Footer.module.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <Box
      component="footer"
      className={styles.footer}
      style={{ background: 'rgb(3, 11, 30)' }}
    >
      {/* Top Section */}
      <Box className={styles.topFooter}>

        {/* Navigation */}
        <Box className={styles.navLinks}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={styles.navLink}
            >
              {link.name}
            </Link>
          ))}
        </Box>

        {/* Social & Contact Icons */}
        <Box className={styles.socialLinks}>

          <Tooltip title="LinkedIn">
            <Link
              href="https://www.linkedin.com/in/shibananda-sahoo-69b253377"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <LinkedInIcon />
            </Link>
          </Tooltip>

          <Tooltip title="Email">
            <Link
              href="mailto:shibanandasahoo26@gmail.com"
              className={styles.socialLink}
            >
              <EmailIcon />
            </Link>
          </Tooltip>

          <Tooltip title="Phone / WhatsApp">
            <Link
              href="tel:+918328836577"
              className={styles.socialLink}
            >
              <PhoneIcon />
            </Link>
          </Tooltip>

        </Box>
      </Box>

      {/* Divider */}
      <Box className={styles.divider}></Box>

      {/* Copyright */}
      <Typography variant="body2" className={styles.text}>
        © {currentYear} <strong>Shibananda Sahoo</strong> · Web Development Intern, AediaX Tech Private Limited
      </Typography>
    </Box>
  );
}

export default Footer;
