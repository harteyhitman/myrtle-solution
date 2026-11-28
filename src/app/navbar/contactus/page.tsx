'use client';

import Navbar from "@/src/components/Navbar/Navbar";
import Image from "next/image";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./ContactUs.module.scss";
import ContactImg from "../../../../public/contact page.jpg";
import Button from "@/src/components/Button/Button";
import Footer from "@/src/components/Footer/Footer";
import BackButton from "@/src/components/BackButton/BackButton";

function ContactInner() {
  const searchParams = useSearchParams();
  const interest = searchParams.get('interest');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (interest) {
      setFormData(prev => ({
        ...prev,
        subject: prev.subject || `Enquiry: ${interest}`
      }));
    }
  }, [interest]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, interest: interest || undefined }),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response:', text);
        throw new Error('Server returned an invalid response. Please check your environment variables.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setSubmitStatus('success');
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <BackButton />
          {/* Header Section */}
          <div className={styles.header}>
            <h1 className={styles.title}>Contact Info</h1>
            <p className={styles.intro}>
            Get in Touch with Myrtle Solutions Canada to Explore Innovative Digital Transformation Strategies.
            </p>
          </div>

          {/* Main Content - Two Columns */}
          <div className={styles.content}>
            {/* Left Column - Image */}
            <div className={styles.imageColumn}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={ContactImg} 
                  alt="Business professionals meeting" 
                  fill 
                  className={styles.image}
                  priority
                />
              </div>
            </div>

            {/* Right Column - Get In Touch */}
            <div className={styles.formColumn}>
              <div className={styles.contactSection}>
                <h2 className={styles.sectionTitle}>Contact Info</h2>
                
                {/* Contact Information */}
                <div className={styles.contactInfo}>
                  <div className={styles.contactItem}>
                    <span className={styles.icon}>📍</span>
                    <span className={styles.contactText}>
                    Company Address: (241 Caribou way North
Lethbridge,
T1H 7E9)
                    </span>
                  </div>
                  
                  <div className={styles.contactItem}>
                    <span className={styles.icon}>✉️</span>
                    <span className={styles.contactText}>
                      Email: <a href="mailto:Support@myrtlesolutions.org" className={styles.emailLink}>Support@myrtlesolutions.org</a>
                    </span>
                  </div>
                  
                  <div className={styles.contactItem}>
                    <span className={styles.icon}>📞</span>
                    <span className={styles.contactText}>
                      Phone: +1 403 615 7876
                    </span>
                  </div>
                </div>

                {/* Calendly Call to Action */}
                <div className={styles.calendlyCta}>
                  <Button
                    href="https://calendly.com/your-username/30min"
                    variant="gold"
                    size="lg"
                    as="link"
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                  >
                    🗓️ Schedule a Free Consultation
                  </Button>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className={styles.contactForm}>
                  <div className={styles.formGroup}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={styles.input}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={styles.input}
                      required
                    />
                  </div>
                  
                  <div className={styles.formGroup}>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={styles.input}
                      required
                    />
                  </div>
                  
                  <div className={styles.formGroup}>
                    <textarea
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      className={styles.textarea}
                      rows={6}
                      required
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className={styles.successMessage}>
                      Thank you! Your message has been sent successfully.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className={styles.errorMessage}>
                      Something went wrong. Please try again.
                    </div>
                  )}
                  
                  <Button 
                    type="submit" 
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={null}>
      <ContactInner />
    </Suspense>
  );
}
