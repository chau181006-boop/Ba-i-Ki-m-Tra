const Portfolio = () => {
    return (
<section className="section-four active_menus" id="portfolio">
            <h2 className="creative fade_down">Featured Projects</h2>
            <h2 className="visionary fade_down">My step-by-step guide ensures a smooth project journey, from the
              initial consultation to the final delivery. I take care of every detail, allowing you to
              focus on what you do best.</h2>
            <div className="tab-btn-main fade_down">
              <a href="javascript:void(0);" data-tab="one" className="aryaBtn tab-btn tab-active">Show All</a>
              <a href="javascript:void(0);" data-tab="two" className="aryaBtn tab-btn">Content</a>
              <a href="javascript:void(0);" data-tab="three" className="aryaBtn tab-btn">Gallery</a>
              <a href="javascript:void(0);" data-tab="four" className="aryaBtn tab-btn">YT Video</a>
              <a href="javascript:void(0);" data-tab="five" className="aryaBtn tab-btn">Vimeo Video</a>
              <div className="clear" />
            </div>
            <div className="tabContainer">
              <div id="one" className="Tabcondent tab-active">
                <div className="gallery">
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img1.jpg" alt="project-img1" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Space In Lost - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space In Lost - Jupiter J2</h3>
                      <p>Content</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img2.jpg" alt="project-img2.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Astronaut Catch Earth</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Astronaut Catch Earth</h3>
                      <p>Gallery</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img3.jpg" alt="project-img3.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Connect With Future Place</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Connect With Future Place</h3>
                      <p>YT Video</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img4.jpg" alt="project-img4.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Mind Process Chips</h3>
                      <p>Vimeo Video</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Pyramids With Illusion</h3>
                      <p>Content</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space Shuttle Launch</h3>
                      <p>Gallery</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3 mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Explore Human Minds</h3>
                      <p>YT Video</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Amazing View</h3>
                      <p>Vimeo Video</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="two" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img1.jpg" alt="project-img1" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Space In Lost - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space In Lost - Jupiter J2</h3>
                      <p>Content</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Pyramids With Illusion</h3>
                      <p>Content</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="three" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img2.jpg" alt="project-img2.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Astronaut Catch Earth</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Astronaut Catch Earth</h3>
                      <p>Gallery</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space Shuttle Launch</h3>
                      <p>Gallery</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="four" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img3.jpg" alt="project-img3.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Connect With Future Place</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Connect With Future Place</h3>
                      <p>YT Video</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Explore Human Minds</h3>
                      <p>YT Video</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="five" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item">
                    <div className="gallery-item-sub vimeo mb-0">
                      <img src="./public/assets/images/project-img4.jpg" alt="project-img4.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Mind Process Chips</h3>
                      <p>Vimeo Video</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Amazing View</h3>
                      <p>Vimeo Video</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Content Modal */}
              <div className="modal fade" id="exampleModal" tabIndex={-1} aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body">
                      <img className="content-img" src="./public/assets/images/content-img.jpg" alt="content-img" />
                      <p className="spce-in-text">Space In Lost - Jupiter J2</p>
                      <p className="spce-in-Content">Content</p>
                      <div className="corporate_main">
                        <div className="cuberto_main">
                          <p className="created_by">Created By :</p>
                          <p className="cuberto">Cuberto</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Date :</p>
                          <p className="cuberto">20/12/2024</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Client :</p>
                          <p className="cuberto">Rayan Patrick</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Categories :</p>
                          <p className="cuberto">Content</p>
                        </div>
                      </div>
                      <p className="ipsum mb-2">Lorem ipsum dolor, sit amet consectetur
                        adipisicing elit. Fuga consequatur delectus porro sapiente
                        molestias, magni quasi sed, enim corporis omnis doloremque
                        soluta inventore dolorum conseqr quo obcaecati rerum sit non.
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga
                        consequatur delectus porro sapiente molestias, magni quasi sed,
                        enim corporis omnis doloremque soluta inventore dolorum
                        consequuntur quo obcaecati rerum sit non.
                      </p>
                      <p className="ipsum">Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Fuga consequatur delectus porro sapiente molestias, magni
                        quasi sed, enim corporis omnis doloremque soluta inventore
                        dolorum consetur quo obcaecati rerum sit non.
                      </p>
                      <div className="plumbing-grid">
                        <img src="./public/assets/images/project-img1.jpg" alt="single-blog-img3" />
                        <img src="./public/assets/images/project-img4.jpg" alt="single-blog-img4" />
                      </div>
                      <p className="ipsum">Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Fuga consequatur delectus porro sapiente molestias, magni
                        quasi sed, enim corporis omnis doloremque soluta inventore
                        dolorum consetur quo obcaecati rerum sit non.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Gallery Modal */}
              <div className="modal fade" id="galleryModal" tabIndex={-1} aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body">
                      <p className="spce-in-text text-gallery">Gallery</p>
                      <div className="gallery-main-card">
                        <a href="./public/assets/images/gallery-img1.jpg" data-fancybox="gallery" data-caption="Caption Images 1">
                          <img src="./public/assets/images/gallery-img1.jpg" alt="gallery-img1" />
                        </a>
                        <a href="./public/assets/images/gallery-img2.jpg" data-fancybox="gallery" data-caption="Caption Images 2">
                          <img src="./public/assets/images/gallery-img2.jpg" alt="gallery-img2" />
                        </a>
                        <a href="./public/assets/images/gallery-img3.jpg" data-fancybox="gallery" data-caption="Caption Images 3">
                          <img src="./public/assets/images/gallery-img3.jpg" alt="gallery-img3" />
                        </a>
                        <a href="./public/assets/images/gallery-img4.jpg" data-fancybox="gallery" data-caption="Caption Images 4">
                          <img src="./public/assets/images/gallery-img4.jpg" alt="gallery-img4" />
                        </a>
                        <a href="./public/assets/images/gallery-img5.jpg" data-fancybox="gallery" data-caption="Caption Images 5">
                          <img src="./public/assets/images/gallery-img5.jpg" alt="gallery-img5" />
                        </a>
                        <a href="./public/assets/images/gallery-img6.jpg" data-fancybox="gallery" data-caption="Caption Images 6">
                          <img src="./public/assets/images/gallery-img6.jpg" alt="gallery-img6" />
                        </a>
                        <a href="./public/assets/images/gallery-img7.jpg" data-fancybox="gallery" data-caption="Caption Images 7">
                          <img src="./public/assets/images/gallery-img7.jpg" alt="gallery-img5" />
                        </a>
                        <a href="./public/assets/images/gallery-img8.jpg" data-fancybox="gallery" data-caption="Caption Images 8">
                          <img src="./public/assets/images/gallery-img8.jpg" alt="gallery-img8" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
    );
};
export default Portfolio;