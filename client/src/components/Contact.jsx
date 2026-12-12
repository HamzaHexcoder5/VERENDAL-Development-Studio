/* contact: the final CTA field — big "Let's talk", email, operating base and
   the enquiry form from the brief (Name, Work email, Company, Project type,
   Budget/timing, Project context, Consent). No phone numbers or response-time
   claims until the owner confirms them. (animation: scene:contact) */

import { Link } from 'react-router-dom';
import BudgetSelect from './BudgetSelect.jsx';
import ProjectTypeSelect from './ProjectTypeSelect.jsx';

export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="m-text-3 contact__title" id="contact-title" style={{ '--len': '10' }}><span className="contact__voice">Let's talk</span><span className="m-dot" aria-hidden="true"></span></h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p className="m-text-5 contact__lead">Tell us what you are making and what you need it to do. Every message is read by the team, and we reply with next steps once we have checked the fit.</p>
          <a data-8b-placeholder="email" className="contact__mail" href="mailto:hello@verendal.com"><span>hello@verendal.com</span></a>
          <dl className="contact__places">
            <div><dt className="m-text-7">Sialkot</dt><dd className="m-text">Punjab, Pakistan<br />hello@verendal.com</dd></div>
            <div><dt className="m-text-7">Markets</dt><dd className="m-text">United States, United Kingdom,<br />Europe, Australia, Canada</dd></div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="contact__form m-surface" noValidate>
          <div className="contact__pair">
            <label className="m-text-6">Name<input className="m-field" name="name" type="text" autoComplete="name" required /></label>
            <label className="m-text-6">Work email<input className="m-field" name="email" type="email" autoComplete="email" required /></label>
          </div>
          <div className="contact__pair">
            <label className="m-text-6">Company<input className="m-field" name="company" type="text" autoComplete="organization" /></label>
            <div className="m-text-6 budget-field">
              <label className="budget-field__label" id="project-label" htmlFor="contact-project">Project type</label>
              <ProjectTypeSelect id="contact-project" name="topic" labelledBy="project-label" />
            </div>
          </div>
          <div className="m-text-6 budget-field">
            <label className="budget-field__label" id="budget-label" htmlFor="contact-budget">Budget / timing (optional)</label>
            <BudgetSelect id="contact-budget" name="budget" labelledBy="budget-label" />
          </div>
          <label className="m-text-6">Project context<textarea className="m-field" name="message" rows="3" minLength="20" required placeholder="The problem, the users, the deadline"></textarea></label>
          <label className="m-text-6 contact__consent"><input className="contact__check" type="checkbox" name="consent" value="yes" required /><span>I agree that Verendal may use these details to respond to my enquiry, as described in the <Link to="/privacy">privacy policy</Link>.</span></label>
          <div className="contact__actions">
            <button className="m-btn" type="submit"><span className="m-btn__label">Send message</span></button>
            <p className="m-text contact__status" role="status" aria-live="polite" data-success="Thank you — your message has been received. We will review it and reply with next steps." data-error="Please add your name, a valid email, a project type and at least a few words about the project." data-failure="Your message could not be sent just now. Please email hello@verendal.com directly."></p>
          </div>
        </form>
      </div>
    </section>
  );
}
