import React from "react";
import Layout from "../components/layout";
import ResponsiveImage from "../components/responsive-image";
import { Seo } from "../components/seo";

const ContactPage = () => {
  return (
    <Layout>
      <Seo
        title="Contact — React & React Native Consulting"
        description="Book a call with Edwards Moses to discuss React, React Native, full-stack builds, prototyping, or improving an existing web or mobile product."
        pathname="/contact/"
        pageType="ContactPage"
      />
      <div className="two-grids -contact">
        <div className="post-thumbnail">
          <ResponsiveImage variant="portrait" src="/assets/i.JPG" />
          <h1 className="post-title">Contact Edwards Moses</h1>
          <p>Tell me about your React or React Native project.</p>
          <p>
            <a href="https://calendly.com/edwardsmoses/30min">
              Book a 30-minute call
            </a>{" "}
            or <a href="mailto:hi@edwardsmoses.com">email me</a>.
          </p>
        </div>
        <div>
          <form
            className="form-container"
            action="https://sendmail.w3layouts.com/SubmitContactForm"
            method="post"
          >
            <div>
              <label htmlFor="w3lName">Name</label>
              <input type="text" name="w3lName" id="w3lName" />
            </div>
            <div>
              <label htmlFor="w3lSender">Email</label>
              <input type="email" name="w3lSender" id="w3lSender" />
            </div>
            <div>
              <label htmlFor="w3lSubject">Subject</label>
              <input type="text" name="w3lSubject" id="w3lSubject" />
            </div>
            <div>
              <label htmlFor="w3lMessage">Message</label>
              <textarea name="w3lMessage" id="w3lMessage"></textarea>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <input
                type="submit"
                className="button -primary"
                style={{ marginRight: 0 }}
              />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};
export default ContactPage;
