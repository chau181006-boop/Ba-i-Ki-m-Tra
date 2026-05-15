const BlogModal = () => {
    return (
        <div
                  className="modal fade"
                  id="BlogModal"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-dialog-scrollable">
                    <div className="modal-content">
                      <div className="modal-header">
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        />
                      </div>
                      <div className="modal-body">
                        <div className="date-tag-eye-main">
                          <p className="date-blog">
                            <img
                              src="./public/assets/images/calendar-clock.svg"
                              alt="calendar-clock"
                            />{" "}
                            March 01, 2025
                          </p>
                          <p className="date-blog">
                            <img
                              src="./public/assets/images/tag.svg"
                              alt="tag"
                            />
                            SEO
                          </p>
                          <p className="date-blog">
                            <img
                              src="./public/assets/images/eye.svg"
                              alt="eye"
                            />
                            1.2k
                          </p>
                        </div>
                        <h2 className="simple-steps">
                          How to Optimize your Website for Better Performance
                        </h2>
                        <img
                          className="single-blog"
                          src="./public/assets/images/single-blog.jpg"
                          alt="single-blog"
                        />
                        <p className="fusc mt-0">
                          In pharetra lectus porttitor eros massa sit mattis
                          quis. Ultricies sed cras arcu integer nisi aliquam.
                          Nibh consequat dignissim iaculis auctor tortor
                          aliquam. Condimentum orci consectetur risus vel vitae
                          sit ipsum eu amet. Elit risus scelerisque sit semper.
                          Eu faucibus at diam pellentesque tortor bibendum nec
                          ullamcorper. Morbi sem quis porttitor suspendisse
                          hendrerit quis rhoncus porttitor in. Sed eros amet
                          bibendum odio lacus eu. Elit volutpat vitae massa id.
                        </p>
                        <div className="qoute-box">
                          <h2>
                            Amidst the chaos of life, let your home be a crystal
                            gentle dance of flames and the energy of creating a
                            haven of pure serenity and magic.
                          </h2>
                          <p className="Michel">Michel Clarck</p>
                        </div>
                        <p className="fusc">
                          Pretium orci quam volutpat tortor dignissim fames
                          tellus. Pulvinar pellentesque ut massa adipiscing
                          neque risus tempor. Egestas molestie nibh amet sodales
                          aliquam. Feugiat at interdum nibh enim ornare.
                          Accumsan sodales adipiscing fringilla eget nulla. Eget
                          nunc consequat non praesent pharetra nibh arcu
                          vulputate arcu. Auctor venenatis elementum sed
                          tincidunt duis pretium ultrices. Nibh pharetra ut sed
                          ipsum.
                        </p>
                        <div className="plan-body">
                          <ul>
                            <li>
                              In pharetra lectus porttitor eros massa sit mattis
                              quis.
                            </li>
                            <li>
                              Ultricies sed cras arcu integer nisi aliquam.
                            </li>
                            <li>
                              Nibh consequat dignissim iaculis auctor tortor
                              aliquam.
                            </li>
                            <li>
                              Condimentum orci consectetur risus vel vitae sit
                              ipsum eu amet.
                            </li>
                            <li>
                              Eu faucibus at diam pellentesque tortor bibendum
                              nec ullamcorper.
                            </li>
                          </ul>
                        </div>
                        <div className="media-main single-blog-media">
                          <a
                            href="https://www.facebook.com/"
                            className="media-icons"
                          >
                            <img
                              src="./public/assets/images/facebook.svg"
                              alt="facebook"
                            />
                          </a>
                          <a
                            href="https://www.instagram.com/"
                            className="media-icons"
                          >
                            <img
                              src="./public/assets/images/insta.svg"
                              alt="insta"
                            />
                          </a>
                          <a href="https://x.com/" className="media-icons">
                            <img
                              src="./public/assets/images/twitter.svg"
                              alt="twitter"
                            />
                          </a>
                          <a
                            href="https://www.behance.net/"
                            className="media-icons"
                          >
                            <img
                              src="./public/assets/images/behance.svg"
                              alt="behance"
                            />
                          </a>
                          <a
                            href="https://dribbble.com/"
                            className="media-icons"
                          >
                            <img
                              src="./public/assets/images/dribbale.svg"
                              alt="dribbale"
                            />
                          </a>
                          <a
                            href="https://www.linkedin.com/"
                            className="media-icons"
                          >
                            <img
                              src="./public/assets/images/linkdin.svg"
                              alt="linkdin"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
    );
};
export default BlogModal;