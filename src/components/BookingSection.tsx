import { SITE_CONFIG } from "@/data/site";
import { Arrow } from "./Arrow";
import styles from "./BookingSection.module.css";

export function BookingSection() {
  const { verifiedCalUrl, contactEmail } = SITE_CONFIG.booking;
  const url = /^https:\/\/cal\.com\/[\w-]+\/[\w-]+\/?$/.test(verifiedCalUrl) ? verifiedCalUrl : "";
  return (
    <section className={styles.booking} id="book" aria-labelledby="book-title">
      <div className={styles.intro}>
        <div className="eyebrow">Book a call</div>
        <h2 id="book-title">What are you <em>building?</em></h2>
        <p>Bring a website, a workflow or a search question to a free 30-minute intro call.</p>
      </div>
      {url ? <div className={styles.calendar}>
        <iframe title="Schedule a Rank Large intro call" loading="lazy" src={url + "?theme=light&layout=month_view"}/>
        <a href={url} target="_blank" rel="noopener noreferrer">Open on Cal.com <Arrow/></a>
      </div> :
      <div className={styles.fallback}>
        <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="6" width="26" height="23" rx="5"/><path d="M3 13h26M10 3v6M22 3v6"/><path d="M11 21h10" stroke="var(--orange)" strokeWidth="2.5"/>
        </svg>
        <h3>Online scheduling is unavailable</h3>
        <p>{contactEmail ? "Email us to arrange a time." : "There’s no calendar connected yet. Please check back to book a call."}</p>
        <a className="pill" href={contactEmail ? "mailto:" + contactEmail : "#faq"}>
          {contactEmail ? "Email us" : "Read the FAQ"}<Arrow angle={contactEmail ? -45 : 90}/>
        </a>
      </div>}
    </section>
  );
}
