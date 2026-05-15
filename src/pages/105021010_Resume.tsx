const Resume = () => {
    return (
<section className="section-six active_menus" id="resume">
            <div className="row resume-sec-row">
              <div className="col-xxl-6 col-lg-6">
                <h2 className="creative brand fade_up">Education</h2>
                <div className="education fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">Master in Design</p>
                    <p className="cursus university">Cambridge University / 2010 - 2014</p>
                    <p className="cursus">Eu nulla at mauris cursus consectetur posuere iaculis ipsum
                      neque. Morbi felis pellentesque ligula sed dictumst.
                    </p>
                  </div>
                </div>
                <div className="education position-relative fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">Bachelor in Science</p>
                    <p className="cursus university">Cambridge University / 2014 - 2016</p>
                    <p className="cursus">Porttitor euismod at semper ut massa. Lorem varius magna
                      volutpat nunc. Et faucibus scelerisque donec eleifenda.
                    </p>
                  </div>
                </div>
                <div className="education position-relative fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">Diploma in Computer</p>
                    <p className="cursus university">Cambridge University / 2016 - 2018</p>
                    <p className="cursus">Adipiscing sed magna tempus arcu morbi. Ipsum pellentesque
                      lorem suscipit in. Hendrerit rhoncus quis tempor urna.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xxl-6 col-lg-6">
                <h2 className="creative brand fade_up">Experience.</h2>
                <div className="education fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">LEAD DESIGN &amp; DEVELOPMENT</p>
                    <p className="cursus university">Envato / 2020 - Current</p>
                    <p className="cursus">Ipsum erat duis leo lectus tellus neque dictumst. Dignissim
                      tortor quis nisl mi lectus facilisis ac eget.
                    </p>
                  </div>
                </div>
                <div className="education position-relative fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">SENIOR DESIGN &amp; DEVELOPEMNT</p>
                    <p className="cursus university">Apple / 2019 - 2020</p>
                    <p className="cursus">Congue dolor gravida eu tristique netus posuere dolor.
                      Penatibus imperdiet egestas ut sit scelerisque sapien a.
                    </p>
                  </div>
                </div>
                <div className="education position-relative fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">JUNIOR DESIGN &amp; DEVELOPMENT</p>
                    <p className="cursus university">Twitter / 2018 - 2019</p>
                    <p className="cursus">Aliquet at interdum pellentesque non fringilla eget orci
                      suspendisse. A iaculis augue vitae ultricies fusce sit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="coding-skill-section">
              <h2 className="creative brand pb-0 fade_down">Top <span>Skills</span></h2>
              <div id="progress">
                <div className="progress-item fade_down" data-skill="Design" data-value={79} style={{background: 'conic-gradient(rgb(188, 231, 12) 79%, rgb(237, 240, 244) 79%)'}}><div className="skill-label">Design</div></div>
                <div className="progress-item fade_down" data-skill="Development" data-value={92} style={{background: 'conic-gradient(rgb(255, 117, 156) 92%, rgb(237, 240, 244) 92%)'}}><div className="skill-label">Development</div></div>
                <div className="progress-item fade_down" data-skill="Testing" data-value={85} style={{background: 'conic-gradient(rgb(0, 204, 151) 85%, rgb(237, 240, 244) 85%)'}}><div className="skill-label">Testing</div></div>
                <div className="progress-item fade_down" data-skill="Marketing" data-value={80} style={{background: 'conic-gradient(rgb(255, 219, 89) 80%, rgb(237, 240, 244) 80%)'}}><div className="skill-label">Marketing</div></div>
                <div className="progress-item fade_down" data-skill="Photography" data-value={76} style={{background: 'conic-gradient(rgb(111, 57, 253) 76%, rgb(237, 240, 244) 76%)'}}><div className="skill-label">Photography</div></div>
              </div>
            </div>
            <div className="coding-skill-section">
              <h2 className="creative brand pb-0 fade_down">Design <span>Skills</span></h2>
              <div className="design-skill-sub-section">
                <div className="design-skills-img-main flip_up">
                  <img src="./public/assets/images/figma-img.png" alt="figma-img" />
                  <div className="skill-counter-main">
                    <p>94%</p>
                    <p>HTML, CSS</p>
                  </div>
                </div>
                <div className="design-skills-img-main photoshop flip_up">
                  <img src="./public/assets/images/photoshop-img.png" alt="photoshop-img" />
                  <div className="skill-counter-main photoshop-text">
                    <p>98%</p>
                    <p>PHOTOSHOP</p>
                  </div>
                </div>
                <div className="design-skills-img-main adobe-xd flip_up">
                  <img src="./public/assets/images/adobe-xd-img.png" alt="adobe-xd-img" />
                  <div className="skill-counter-main adobe-xd-text">
                    <p>88%</p>
                    <p>ADOBE XD</p>
                  </div>
                </div>
                <div className="design-skills-img-main sketch flip_up">
                  <img src="./public/assets/images/sktech-img.png" alt="sktech-img" />
                  <div className="skill-counter-main sketch-text">
                    <p>85%</p>
                    <p>SKETCH</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="awards-section overflow-hidden">
              <h2 className="creative pb-0 fade_down">Awards.</h2>
              <div className="row awards-row">
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="box-item flip_up">
                    <div className="flip-box">
                      <div className="flip-box-front">
                        <div className="inner">
                          <div className="years-award-img">
                            <img className="winner-award" src="./public/assets/images/winner-award.png" alt="winner-award" />
                            <p className="award-yer">2025</p>
                          </div>
                          <p className="award-interior">Awwwards Interior</p>
                          <p className="award-winner-text">Winner</p>
                        </div>
                      </div>
                      <div className="flip-box-back">
                        <div className="inner">
                          <p className="flip-back-text">Lorem ipsum dolor sit amet consectetur,
                            adipisicing elit. Sit, perferendis!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="box-item flip_up">
                    <div className="flip-box">
                      <div className="flip-box-front">
                        <div className="inner">
                          <div className="years-award-img">
                            <img className="winner-award" src="./public/assets/images/winner-award2.png" alt="winner-award2" />
                            <p className="award-yer">2024</p>
                          </div>
                          <p className="award-interior">The Webby Awards</p>
                          <p className="award-winner-text">Nominee</p>
                        </div>
                      </div>
                      <div className="flip-box-back">
                        <div className="inner">
                          <p className="flip-back-text">Lorem ipsum dolor sit amet consectetur,
                            adipisicing elit. Sit, perferendis!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="box-item flip_up">
                    <div className="flip-box">
                      <div className="flip-box-front">
                        <div className="inner">
                          <div className="years-award-img">
                            <img className="winner-award" src="./public/assets/images/winner-award3.png" alt="winner-award3" />
                            <p className="award-yer">2023</p>
                          </div>
                          <p className="award-interior">EWA Design</p>
                          <p className="award-winner-text">Winner</p>
                        </div>
                      </div>
                      <div className="flip-box-back">
                        <div className="inner">
                          <p className="flip-back-text">Lorem ipsum dolor sit amet consectetur,
                            adipisicing elit. Sit, perferendis!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                  <div className="box-item flip_up">
                    <div className="flip-box">
                      <div className="flip-box-front">
                        <div className="inner">
                          <div className="years-award-img">
                            <img className="winner-award" src="./public/assets/images/winner-award4.png" alt="winner-award4" />
                            <p className="award-yer">2022</p>
                          </div>
                          <p className="award-interior">BEST Star</p>
                          <p className="award-winner-text">Winner</p>
                        </div>
                      </div>
                      <div className="flip-box-back">
                        <div className="inner">
                          <p className="flip-back-text">Lorem ipsum dolor sit amet consectetur,
                            adipisicing elit. Sit, perferendis!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
    );
};
export default Resume;