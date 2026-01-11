import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:shibanandasahoo26@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>Contact Shibananda Sahoo | Web Development Intern</title>

        <meta
          name="description"
          content="Contact Shibananda Sahoo, Web Development Intern at AediaX Tech Private Limited. Reach out for web development projects, internships, collaborations, or learning opportunities."
        />

        <meta
          name="keywords"
          content="Shibananda Sahoo contact, Web Development Intern, Frontend Developer contact, React Developer India, AediaX Tech Intern"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Shibananda Sahoo" />
        <meta
          property="og:description"
          content="Get in touch with Shibananda Sahoo for web development collaborations, internships, and project discussions."
        />
        <meta property="og:site_name" content="Shibananda Sahoo Portfolio" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Shibananda Sahoo" />
        <meta
          name="twitter:description"
          content="Web Development Intern | Frontend Developer | React"
        />

        {/* Canonical */}
        <link rel="canonical" href="https://yourdomain.com/contact" />

        {/* Extra */}
        <meta name="author" content="Shibananda Sahoo" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Shibananda Sahoo",
            "description": "Contact page of Shibananda Sahoo, Web Development Intern",
            "author": {
              "@type": "Person",
              "name": "Shibananda Sahoo",
              "jobTitle": "Web Development Intern",
              "email": "shibanandasahoo26@gmail.com"
            },
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "email": "shibanandasahoo26@gmail.com",
                "contactType": "personal",
                "availableLanguage": "English"
              },
              {
                "@type": "ContactPoint",
                "telephone": "+918328836577",
                "contactType": "WhatsApp",
                "areaServed": "IN",
                "availableLanguage": "English"
              }
            ]
          }
          `}
        </script>
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box className={styles.contactContainer}>
        <Typography variant="h2" className={styles.title}>
          Contact
        </Typography>

        <Typography className={styles.subtitle}>
          Let’s connect for learning, projects, and collaboration.
        </Typography>

        {/* Contact Details */}
        <Box className={styles.contactInfo}>
          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong> shibanandasahoo26@gmail.com
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/918328836577"
              target="_blank"
              underline="none"
              aria-label="Contact via WhatsApp"
            >
              +91 83288 36577 (WhatsApp)
            </Link>
          </Typography>
        </Box>

        {/* Contact Form */}
        <Box className={styles.formWrapper}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
            />

            <Button type="submit" className={styles.submitButton}>
              Send Message
            </Button>
          </form>
        </Box>
      </Box>
    </>
  );
}

export default Contact;
