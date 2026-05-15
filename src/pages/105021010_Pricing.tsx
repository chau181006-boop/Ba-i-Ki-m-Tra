const Pricing = () => {
    return (
<section className="section-Seven active_menus" id="pricingPlan">
            <h2 className="creative brand pb-0 fade_down">Pricing <span>Plan</span></h2>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box">
                  <img src="./public/assets/images/basic-plain.svg" alt="basic-plain" />
                  <p className="basic-plain-text">Basic Plan</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">25<sup>$</sup><span>/mon</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Web Development</h3>
                  <h3 className="pricing-plaines-name">Mobile Development</h3>
                  <h3 className="pricing-plaines-name">Advertising</h3>
                  <h3 className="pricing-plaines-name">Graphic Design</h3>
                  <h3 className="pricing-plaines-name mb-0">Project Management</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Choose Plan <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% taxes will include after make price</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box2">
                  <img src="./public/assets/images/strandard-plan.svg" alt="strandard-plan" />
                  <p className="basic-plain-text">Standard Plan</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">75<sup>$</sup><span>/mon</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Web Development</h3>
                  <h3 className="pricing-plaines-name">Mobile Development</h3>
                  <h3 className="pricing-plaines-name">Advertising</h3>
                  <h3 className="pricing-plaines-name">Graphic Design</h3>
                  <h3 className="pricing-plaines-name mb-0">Project Management</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Choose Plan <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% taxes will include after make price</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main mb-0 zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box3">
                  <img src="./public/assets/images/gold-plan.svg" alt="gold-plan" />
                  <p className="basic-plain-text">Gold Plan</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">125<sup>$</sup><span>/mon</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Web Development</h3>
                  <h3 className="pricing-plaines-name">Mobile Development</h3>
                  <h3 className="pricing-plaines-name">Advertising</h3>
                  <h3 className="pricing-plaines-name">Graphic Design</h3>
                  <h3 className="pricing-plaines-name mb-0">Project Management</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Choose Plan <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% taxes will include after make price</p>
                </div>
              </div>
            </div>
            {/* Blog Modal */}
            <div className="modal fade" id="PricingModal" tabIndex={-1} aria-hidden="true">
              <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                  <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                  </div>
                  <div className="modal-body">
                    <p className="spce-in-text text-gallery">Select Plan</p>
                    <form id="select-plan">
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
                      <div className="input-main m-0">
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Phone*</p>
                            <input type="text" placeholder="Phone Number" name="subject" autoComplete="off" />
                          </div>
                        </div>
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Select Plan*</p>
                            <div className="wrapper">
                              <div className="formDropDown">Choose Plan
                                <img className="arrow-icon-form" src="./public/assets/images/down-arrow.svg" alt="arrow-icon-form" />
                              </div>
                              <div className="position-relative">
                                <ul className="formDropDown-ul-list">
                                  <li>
                                    <a href="javascript:void(0)">Basic Plan -
                                      $25/month</a>
                                  </li>
                                  <li>
                                    <a href="javascript:void(0)">Standard Plan -
                                      $75/month
                                    </a>
                                  </li>
                                  <li><a href="javascript:void(0)">Gold Plan -
                                      $125/month</a></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="submit-btn-main">
                        <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn">Submit
                          <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                        </a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
    );
};
export default Pricing;