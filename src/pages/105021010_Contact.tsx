const Contact = () => {
    return (
        <section className="section-nine active_menus" id="contact">
        <h3 className="creative brand fade_down">Let’s Talk <span> With Us</span></h3>
        <h3 className="visionary fade_down">We are the top creative agency for branding corp. We offer a
          full range of services to help clients improve their search engine rankings and drive more
          traffic to their websites.</h3>
        <div className="contact-box-grid">
          <div className="contact-sec-box zoom_in">
            <p className="call-us-contact">
              <img className="call-us-contact-img" src="./public/assets/images/call.svg" alt="call" /> Call
              Us
            </p>
            <p className="day-time">Monday to Friday 8:30 - 17:00</p>
            <a href="tel:(+1)5623894336" className="call-num">
              <p>(+1) 5623 894 336</p>
            </a>
          </div>
          <div className="contact-sec-box zoom_in">
            <p className="call-us-contact">
              <img className="call-us-contact-img" src="./public/assets/images/email.svg" alt="call" /> Chat
              to Us
            </p>
            <p className="day-time">Our friendly team is here to help.</p>
            <a href="mailto:hello@aryaStone.com" className="call-num">
              <p>hello@aryaStone.com</p>
            </a>
          </div>
          <div className="contact-sec-box zoom_in">
            <p className="call-us-contact">
              <img className="call-us-contact-img" src="./public/assets/images/loaction.svg" alt="loaction" />Visit Us
            </p>
            <p className="day-time">Come say hello at our office HQ.</p>
            <p className="call-num">180 East 45th Street 17, New York, NY 10065</p>
          </div>
        </div>
        <iframe className="map-iframe" src="./public/assets/images/embed.html" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
        </iframe>
        <h3 className="creative brand got">Got Ideas? <span> We've got the skills</span></h3>
        <h3 className="visionary">We are the top creative agency for branding corp. We offer a full range of
          services to help clients improve their search engine rankings and drive more traffic to
          their websites.</h3>
        <form>
          <div className="input-main">
            <div className="labal-input">
              <p className="labal">NAME*</p>
              <input type="text" placeholder="Your Full Name" name="YourName" autoComplete="off" />
            </div>
            <div className="labal-input">
              <p className="labal">EMAIL*</p>
              <input type="text" placeholder="Your Email Address" name="EmailID" autoComplete="off" />
            </div>
          </div>
          <div className="input-main">
            <div className="labal-input">
              <p className="labal">SUBJECT*</p>
              <input type="text" placeholder="Your Subject" name="subject" autoComplete="off" />
            </div>
          </div>
          <div className="input-main">
            <div className="labal-input">
              <p className="labal">MESSAGE*</p>
              <input type="text" placeholder="Write Your Message..." name="message" autoComplete="off" />
            </div>
          </div>
          <div className="download-btn">
            <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn">
              Send Message <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
            </a>
          </div>
        </form>
      </section>
    );
};
export default Contact;