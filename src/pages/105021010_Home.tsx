const Home = () => {
    return (
        <section className="section-one active_menus" id="home">
        <div className="row section-one-row">
          <div className="col-xxl-6 col-xl-6 col-lg-6">
            <p className="hi-there fade_down show">Hi there! <span>👋</span></p>
            <h1 className="creative fade_down show">Creative Web &amp; UI Designer.</h1>
            <h2 className="visionary fade_down show">I am a visionary creative designer, known for my ability
              to turn concepts into captivating visual narratives. My deep passion for the world
              of design allows me to craft compelling stories through my artistic ingenuity.</h2>
            <div className="download-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/assets/pdf/olivia_resume.pdf" className="aryaBtn">
                Download CV <img src="./public/assets/images/download-svg.svg" alt="download-svg" />
              </a>
            </div>
          </div>
          <div className="col-xxl-6 col-xl-6 col-lg-6 portfolio-girl-img-col">
            <div className="position-relative zoom_in show">
              <img className="portfolio-girl-img" src="./public/assets/images/portfolio-girl.jpg" alt="portfolio-girl" />
              <div className="girl-name">
                <p className="ityped" /><span className="ityped-cursor">|</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
};
export default Home;