import Footer from "./components/105021010_Footer"
import Header from "./components/105021010_Header"
import { useScriptAnimations } from "./hooks"


function App() {
  // Initialize all animations and interactions after React renders
  useScriptAnimations();

  return (
    <>
<div>
  {/* ====================================== Preloader ===================================== */}
  <div className="preloader" style={{translate: 'none', rotate: 'none', scale: 'none', transform: 'translate(0px, -1000px)', display: 'none', zIndex: -1}}>
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
      <path id="loade-svg" d="M0 2S175 1 500 1s500 1 500 1V0H0Z" />
    </svg>
    <div className="loader-main">
      <div className="loading" style={{translate: 'none', rotate: 'none', scale: 'none', opacity: 0, transform: 'translate(0px, -50px)'}}>
        <span data-text="L">L</span>
        <span data-text="O">O</span>
        <span data-text="A">A</span>
        <span data-text="D">D</span>
        <span data-text="I">I</span>
        <span data-text="N">N</span>
        <span data-text="G">G</span>
      </div>
    </div>
  </div><div className="site-containe">
    {/* ====================================== Header ===================================== */}
    <div className="container" id="mainHeader">
      <Header/>
    </div>
    {/* ====================================== Side Menu ===================================== */}
    <div className="container">
      <div className="row main-row">
        <div className="col-xxl-3 col-xl-3 col-lg-4">
          <div className="side-menu-main">
            <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html" className="side-menu-two-logo">
              <img className="logo" src="./public/assets/images/logo.svg" alt="logo" />
            </a>
            <div className="portfolio-girl-menu-main">
              <img src="./public/assets/images/mèo.jpg" alt="portfolio-girl-menu" />
            </div>
            <div className="list-menu">
              <p className="side-menu-arya">Hoàn Châu</p>
              <p className="web-arya">NHÀ THIẾT KẾ WEB & UI</p>
              <div className="media-main">
                <a href="https://www.facebook.com/" className="media-icons">
                  <img src="./public/assets/images/facebook.svg" alt="facebook" />
                </a>
                <a href="https://www.instagram.com/" className="media-icons">
                  <img src="./public/assets/images/insta.svg" alt="insta" />
                </a>
                <a href="https://x.com/" className="media-icons">
                  <img src="./public/assets/images/twitter.svg" alt="twitter" />
                </a>
                <a href="https://www.behance.net/" className="media-icons">
                  <img src="./public/assets/images/behance.svg" alt="behance" />
                </a>
                <a href="https://dribbble.com/" className="media-icons">
                  <img src="./public/assets/images/dribbale.svg" alt="dribbale" />
                </a>
                <a href="https://www.linkedin.com/" className="media-icons">
                  <img src="./public/assets/images/linkdin.svg" alt="linkdin" />
                </a>
              </div>
            </div>
            <div className="list-menu menu-list-main d-xl-none">
              <ul className="side-menu-ul">
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#home" className="active">TRANG CHỦ<img src="./public/assets/images/home.svg" alt="home" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#about" className>GIỚI THIỆU<img src="./public/assets/images/about.svg" alt="about" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#services" className>DỊCH VỤ<img src="./public/assets/images/services.svg" alt="services" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#portfolio" className>DỰ ÁN<img src="./public/assets/images/portfolio.svg" alt="portfolio" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#testimonial" className>ĐÁNH GIÁ<img src="./public/assets/images/testimonial.svg" alt="testimonial" />
                  </a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#resume" className>HỒ SƠ<img src="./public/assets/images/resume.svg" alt="resume" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#pricingPlan" className>BẢNG GIÁ<img src="./public/assets/images/pricingPlan.svg" alt="pricingPlan" />
                  </a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#blog" className>BLOG<img src="./public/assets/images/blog.svg" alt="blog" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#contact" className>LIÊN HỆ<img src="./public/assets/images/contact.svg" alt="contact" /></a>
                </li>
              </ul>
            </div>
            <div className="list-menu">
              <p className="phone-text">ĐIỆN THOẠI:</p>
              <a href="tel:+(01)5623894336" className="phone-num">
                <p>+(01) 5623 894 336</p>
              </a>
              <p className="phone-text">EMAIL:</p>
              <a href="mailto:hello@aryaStone.com" className="phone-num">
                <p>hello@Chau.com</p>
              </a>
              <p className="phone-text">ĐỊA CHỈ:</p>
              <p className="phone-num">Việt Nam</p>
              <div className="Hire-Me-side-menu">
                <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/assets/pdf/olivia_resume.pdf" className="aryaBtn">
                  Thuê Tôi! <img className="hireMe-svg-side" src="./public/assets/images/hireMe-svg.svg" alt="download-svg" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xxl-9 col-xl-9 col-lg-12" data-bs-spy="scroll">
          {/* ====================================== Section-One ===================================== */}
          <section className="section-one active_menus" id="home">
            <div className="row section-one-row">
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <p className="hi-there fade_down show">Xin chào! <span>👋</span></p>
                <h1 className="creative fade_down show">Nhà Thiết Kế Web & UI Sáng Tạo.</h1>
                <h2 className="visionary fade_down show">Tôi là một nhà thiết kế sáng tạo có tầm nhìn, được biết đến với khả năng
                  biến những ý tưởng thành những câu chuyện hình ảnh hấp dẫn. Đam mê sâu sắc của tôi về thế giới
                  thiết kế cho phép tôi tạo ra những câu chuyện hấp dẫn thông qua sự khéo léo nghệ thuật của mình.</h2>
                <div className="download-btn">
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/assets/pdf/olivia_resume.pdf" className="aryaBtn">
                    Tải CV <img src="./public/assets/images/download-svg.svg" alt="download-svg" />
                  </a>
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 portfolio-girl-img-col">
                <div className="position-relative zoom_in show">
                  <img className="portfolio-girl-img" src="./public/assets/images/mèo.jpg" alt="portfolio-girl" />
                  <div className="girl-name">
                    <p className="ityped" /><span className="ityped-cursor">|</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ====================================== Section-Two ===================================== */}
          <section className="section-two overflow-hidden active_menus" id="about">
            <div className="row">
              <div className="col-xxl-5 col-xl-5 col-lg-5 about-col">
                <h2 className="arya-stack-about fade_down show"><span>Tôi là</span> Hoàn Châu</h2>
                <p className="WebExperts fade_down show">Chuyên Gia Web Của Bạn</p>
                <div className="yer-exp-box-main">
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={07}>0</p>
                    <div>
                      <p>+</p>
                      <p>Năm Kinh Nghiệm.</p>
                    </div>
                  </div>
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={26}>0</p>
                    <div>
                      <p>k+</p>
                      <p>Giờ Làm Việc</p>
                    </div>
                  </div>
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={148}>0</p>
                    <div>
                      <p>+</p>
                      <p>Dự Án Hoàn Thành</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xxl-7 col-xl-7 col-lg-7 self-taught-col">
                <h2 className="self-taught">Xin chào! <span>Tôi là Châu</span> một nhà thiết kế web & phát triển UI tự học &
                  từng đoạt giải thưởng với hơn <span>bảy năm
                    kinh nghiệm làm việc.</span> bắt đầu trong phòng của đứa trẻ và trở nên chuyên nghiệp tại các công ty
                  <span>Ren Tech</span> nổi tiếng.
                </h2>
                <h2 className="visionary">Tôi biến ý tưởng thành trải nghiệm kỹ thuật số có tác động,
                  cung cấp các giải pháp sáng tạo nâng cao thương hiệu và thu hút khán giả trên toàn thế giới.
                </h2>
                <div className="about-deatils-head fade_down">
                  <div className="about-detail-main">
                    <p className="about-detail">Tên</p>
                    <p className="about-detail-info"> Châu</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Quốc tịch</p>
                    <p className="about-detail-info">Việt Nam</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Điện thoại</p>
                    <p className="about-detail-info">+(84) 234 567 890</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Email</p>
                    <p className="about-detail-info">hello@chau.com</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Kinh nghiệm</p>
                    <p className="about-detail-info">0 năm</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Freelance</p>
                    <p className="about-detail-info">Sẵn có</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Skype</p>
                    <p className="about-detail-info">hello.chau</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Ngôn ngữ</p>
                    <p className="about-detail-info">Tiếng Anh</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ====================================== Section-Three ===================================== */}
          <section className="section-three active_menus" id="services">
            <h3 className="creative brand fade_down">Giúp các thương hiệu <span>đạt được sự thành thạo kỹ thuật số về</span>
              Đổi mới sáng tạo <span>và</span> Lập kế hoạch chiến lược.
            </h3>
            <h3 className="visionary fade_down">Biến ý tưởng thành hiện thực kỹ thuật số bằng cách kết hợp những hiểu biết chiến lược
              với thiết kế sáng tạo, giúp các thương hiệu phát triển mạnh trong một cảnh quan kỹ thuật số đang phát triển nhanh chóng.</h3>
            <div className="services-box fade_down" id="services-box">
              <div>
                <img className="services-icon" src="./public/assets/images/web.svg" alt="web" />
                <p className="web-dev-text">Thiết Kế & Phát Triển Web</p>
              </div>
              <p className="visionary">Pellentesque consequat ornare arcu magna mattis. Morbi non dictum
                egestas pretium leo enim. Volutpat nulla purus at libero. Vel pharetra donec urna
                scelerisque vel.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/images/UI-design.svg" alt="UI-design" />
                <p className="web-dev-text">Thiết Kế & Trải Nghiệm UI</p>
              </div>
              <p className="visionary">Facilisis auctor adipiscing magna mollis cras aliquet morbi. Quisque
                enim tempor eget integer nam at egestas eu. Maecenas nec varius pharetra pulvinar elit
                faucibus scelerisque ut.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/images/digital.svg" alt="web" />
                <p className="web-dev-text">Giải Pháp Kỹ Thuật Số Web & Mạng Xã Hội</p>
              </div>
              <p className="visionary">Eleifend odio accumsan lectus nec neque purus et pellentesque. Amet
                quam habitasse pulvinar rutrum leo. Erat et venenatis quam odio turpis viverra
                tristique.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/images/branding.svg" alt="branding" />
                <p className="web-dev-text">Xây Dựng Thương Hiệu & Chiến Lược</p>
              </div>
              <p className="visionary">In vitae accumsan tincidunt venenatis. Tempus enim elementum id
                tristique. Mi sapien ullamcorper arcu sagittis ante pharetra etiam aliquet sollicitudin
                nulla.</p>
            </div>
            <div className="services-box mb-0 fade_down">
              <div>
                <img className="services-icon" src="./public/assets/images/video.svg" alt="video" />
                <p className="web-dev-text">Video & Nhiếp Ảnh</p>
              </div>
              <p className="visionary">Mauris orci consequat at dolor in. Fringilla in at magna netus eleifend
                sit faucibus ultricies est. Euismod non dui potenti interdum neque praesent posuere.</p>
            </div>
          </section>
          {/* ====================================== Section-Four ===================================== */}
          <section className="section-four active_menus" id="portfolio">
            <h2 className="creative fade_down">Dự Án Tiêu Biểu</h2>
            <h2 className="visionary fade_down">Hướng dẫn từng bước của tôi đảm bảo một hành trình dự án suôn sẻ, từ
              tư vấn ban đầu đến giao hàng cuối cùng. Tôi chăm sóc mọi chi tiết, cho phép bạn
              tập trung vào những gì bạn làm tốt nhất.</h2>
            <div className="tab-btn-main fade_down">
              <a href="javascript:void(0);" data-tab="one" className="aryaBtn tab-btn tab-active">Xem Tất Cả</a>
              <a href="javascript:void(0);" data-tab="two" className="aryaBtn tab-btn">Nội Dung</a>
              <a href="javascript:void(0);" data-tab="three" className="aryaBtn tab-btn">Thư Viện</a>
              <a href="javascript:void(0);" data-tab="four" className="aryaBtn tab-btn">Video YT</a>
              <a href="javascript:void(0);" data-tab="five" className="aryaBtn tab-btn">Video Vimeo</a>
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
                        <p className="overlay-text">Không Gian Lạc Lối - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Không Gian Lạc Lối - Jupiter J2</h3>
                      <p>Nội Dung</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img2.jpg" alt="project-img2.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Phi Hành Gia Bắt Trái Đất</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Phi Hành Gia Bắt Trái Đất</h3>
                      <p>Thư Viện</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img3.jpg" alt="project-img3.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Kết Nối Với Nơi Tương Lai</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Kết Nối Với Nơi Tương Lai</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img4.jpg" alt="project-img4.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Quá Trình Tư Duy Chip</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Kim Tự Tháp Với Ảo Giác</h3>
                      <p>Nội Dung</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Tàu Con Thoi Không Gian Phóng</h3>
                      <p>Thư Viện</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3 mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Khám Phá Tâm Trí Con Người</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Tầm Nhìn Tuyệt Vời</h3>
                      <p>Video Vimeo</p>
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
                        <p className="overlay-text">Không Gian Lạc Lối - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Không Gian Lạc Lối - Jupiter J2</h3>
                      <p>Nội Dung</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/images/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Kim Tự Tháp Với Ảo Giác</h3>
                      <p>Nội Dung</p>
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
                        <p className="overlay-text">Phi Hành Gia Bắt Trái Đất</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Phi Hành Gia Bắt Trái Đất</h3>
                      <p>Thư Viện</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/images/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Tàu Con Thoi Không Gian Phóng</h3>
                      <p>Thư Viện</p>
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
                        <p className="overlay-text">Kết Nối Với Nơi Tương Lai</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Kết Nối Với Nơi Tương Lai</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/images/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Khám Phá Tâm Trí Con Người</h3>
                      <p>Video YT</p>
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
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Quá Trình Tư Duy Chip</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/images/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/images/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Quá Trình Tư Duy Chip</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Tầm Nhìn Tuyệt Vời</h3>
                      <p>Video Vimeo</p>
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
                      <p className="spce-in-text">Không Gian Lạc Lối - Jupiter J2</p>
                      <p className="spce-in-Content">Nội Dung</p>
                      <div className="corporate_main">
                        <div className="cuberto_main">
                          <p className="created_by">Tạo Bởi :</p>
                          <p className="cuberto">Cuberto</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Ngày :</p>
                          <p className="cuberto">20/12/2024</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Khách Hàng :</p>
                          <p className="cuberto">Rayan Patrick</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Danh Mục :</p>
                          <p className="cuberto">Nội Dung</p>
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
                      <p className="spce-in-text text-gallery">Thư Viện</p>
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
          {/* ====================================== Section-Five ===================================== */}
          <section className="section-five active_menus" id="testimonial">
            <h3 className="creative brand fade_down">Khách Hàng Của Chúng Tôi <span>thích làm việc với chúng tôi, chúng tôi tự tin
              </span>Bạn Cũng Sẽ Như Vậy!
            </h3>
            <h3 className="visionary fade_down">Khách hàng hạnh phúc của chúng tôi đưa ra phản hồi có tác động và tích cực về
              dịch vụ hỗ trợ khách hàng & v.v.</h3>
            <div className="testimonial zoom_in slick-initialized slick-slider slick-dotted">
              <div className="slick-list draggable"><div className="slick-track" style={{opacity: 1, width: 9064, transform: 'translate3d(-3296px, 0px, 0px)'}}><div className="testimonial-box slick-slide slick-cloned" data-slick-index={-1} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img5.jpg" alt="client-img5" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tốt Nhất!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Lewi Andrew <span>(Nhà Phát Triển)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide" data-slick-index={0} aria-hidden="true" style={{width: 814}} tabIndex={-1} role="tabpanel" id="slick-slide00" aria-describedby="slick-slide-control00">
                    <img className="client-img" src="./public/assets/images/client-img1.jpg" alt="client-img1" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Robert Alikson <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide" data-slick-index={1} aria-hidden="true" style={{width: 814}} tabIndex={-1} role="tabpanel" id="slick-slide01" aria-describedby="slick-slide-control01">
                    <img className="client-img" src="./public/assets/images/client-img2.jpg" alt="client-img2" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Olivia Segio <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide" data-slick-index={2} aria-hidden="true" style={{width: 814}} tabIndex={-1} role="tabpanel" id="slick-slide02" aria-describedby="slick-slide-control02">
                    <img className="client-img" src="./public/assets/images/client-img3.jpg" alt="client-img3" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Andrew Lewis <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-current slick-active" data-slick-index={3} aria-hidden="false" style={{width: 814}} tabIndex={0} role="tabpanel" id="slick-slide03" aria-describedby="slick-slide-control03">
                    <img className="client-img" src="./public/assets/images/client-img4.jpg" alt="client-img4" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tốt!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Dan Sawyer <span>(Quản Lý)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide" data-slick-index={4} aria-hidden="true" style={{width: 814}} tabIndex={-1} role="tabpanel" id="slick-slide04" aria-describedby="slick-slide-control04">
                    <img className="client-img" src="./public/assets/images/client-img5.jpg" alt="client-img5" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tốt Nhất!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Lewi Andrew <span>(Nhà Phát Triển)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-cloned" data-slick-index={5} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img1.jpg" alt="client-img1" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Robert Alikson <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-cloned" data-slick-index={6} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img2.jpg" alt="client-img2" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, who dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Olivia Segio <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-cloned" data-slick-index={7} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img3.jpg" alt="client-img3" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tuyệt Vời!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Andrew Lewis <span>(Giám Đốc Điều Hành tại Envato)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-cloned" data-slick-index={8} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img4.jpg" alt="client-img4" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tốt!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Dan Sawyer <span>(Quản Lý)</span></p>
                    </div>
                  </div><div className="testimonial-box slick-slide slick-cloned" data-slick-index={9} id aria-hidden="true" style={{width: 814}} tabIndex={-1}>
                    <img className="client-img" src="./public/assets/images/client-img5.jpg" alt="client-img5" />
                    <div className="slider-text-group">
                      <div className="am-text-main">
                        <p>Dịch Vụ Tốt Nhất!</p>
                        <img src="./public/assets/images/qote.svg" alt="qote" />
                      </div>
                      <p className="Neque">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet
                        consectetur, adipisci velit, sed quia non numquam eius tempora in labore et
                        dolore magnam aliquam quaerat voluptatem. minima a quis nostrum exercitationem
                        ullam.
                      </p>
                      <p className="client-name">Lewi Andrew <span>(Nhà Phát Triển)</span></p>
                    </div>
                  </div></div></div>
              <ul className="slick-dots" style={{}} role="tablist"><li className role="presentation"><button type="button" role="tab" id="slick-slide-control00" aria-controls="slick-slide00" aria-label="1 of 5" tabIndex={-1}>1</button></li><li role="presentation" className><button type="button" role="tab" id="slick-slide-control01" aria-controls="slick-slide01" aria-label="2 of 5" tabIndex={-1}>2</button></li><li role="presentation" className><button type="button" role="tab" id="slick-slide-control02" aria-controls="slick-slide02" aria-label="3 of 5" tabIndex={-1}>3</button></li><li role="presentation" className="slick-active"><button type="button" role="tab" id="slick-slide-control03" aria-controls="slick-slide03" aria-label="4 of 5" tabIndex={0} aria-selected="true">4</button></li><li role="presentation" className><button type="button" role="tab" id="slick-slide-control04" aria-controls="slick-slide04" aria-label="5 of 5" tabIndex={-1}>5</button></li></ul></div>
            <div className="section-title">
              <div className="line" />
              <div className="title-box">KHÁCH HÀNG TUYỆT VỜI CỦA TÔI</div>
              <div className="line" />
            </div>
            <div className="logos logos2">
              <div className="logos-slide">
                <div className="marquee__content">
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo1.png" alt="client-logo1" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo2.png" alt="client-logo2" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo3.png" alt="client-logo3" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo4.png" alt="client-logo4" />
                  </div>
                </div>
              </div>
              <div className="logos-slide">
                <div className="marquee__content">
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo1.png" alt="client-logo1" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo2.png" alt="client-logo2" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo3.png" alt="client-logo3" />
                  </div>
                  <div className="marquee-img-main">
                    <img className="brand-logos" src="./public/assets/images/client-logo4.png" alt="client-logo4" />
                  </div>
                </div>
              </div></div>
          </section>
          {/* ====================================== Section-Six ===================================== */}
          <section className="section-six active_menus" id="resume">
            <div className="row resume-sec-row">
              <div className="col-xxl-6 col-lg-6">
                <h2 className="creative brand fade_up">Học Vấn</h2>
                <div className="education fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">Thạc Sĩ Thiết Kế</p>
                    <p className="cursus university">Đại Học Cambridge / 2010 - 2014</p>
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
                    <p className="bachelor">Cử Nhân Khoa Học</p>
                    <p className="cursus university">Đại Học Cambridge / 2014 - 2016</p>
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
                    <p className="bachelor">Chứng Chỉ Máy Tính</p>
                    <p className="cursus university">Đại Học Cambridge / 2016 - 2018</p>
                    <p className="cursus">Adipiscing sed magna tempus arcu morbi. Ipsum pellentesque
                      lorem suscipit in. Hendrerit rhoncus quis tempor urna.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xxl-6 col-lg-6">
                <h2 className="creative brand fade_up">Kinh Nghiệm.</h2>
                <div className="education fade_up">
                  <div className="side_circle_ring">
                    <div className="small_yellow_border">
                      <div className="small_yellow_circle" />
                    </div>
                  </div>
                  <div className="small_yellow_border_main">
                    <p className="bachelor">TRƯỞNG NHÓM THIẾT KẾ & PHÁT TRIỂN</p>
                    <p className="cursus university">Envato / 2020 - Hiện Tại</p>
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
                    <p className="bachelor">NHÀ THIẾT KẾ & PHÁT TRIỂN CẤP CAO</p>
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
                    <p className="bachelor">NHÀ THIẾT KẾ & PHÁT TRIỂN junior</p>
                    <p className="cursus university">Twitter / 2018 - 2019</p>
                    <p className="cursus">Aliquet at interdum pellentesque non fringilla eget orci
                      suspendisse. A iaculis augue vitae ultricies fusce sit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="coding-skill-section">
              <h2 className="creative brand pb-0 fade_down">Kỹ Năng <span>Hàng Đầu</span></h2>
              <div id="progress">
                <div className="progress-item fade_down" data-skill="Design" data-value={79} style={{background: 'conic-gradient(rgb(188, 231, 12) 79%, rgb(237, 240, 244) 79%)'}}><div className="skill-label">Thiết Kế</div></div>
                <div className="progress-item fade_down" data-skill="Development" data-value={92} style={{background: 'conic-gradient(rgb(255, 117, 156) 92%, rgb(237, 240, 244) 92%)'}}><div className="skill-label">Phát Triển</div></div>
                <div className="progress-item fade_down" data-skill="Testing" data-value={85} style={{background: 'conic-gradient(rgb(0, 204, 151) 85%, rgb(237, 240, 244) 85%)'}}><div className="skill-label">Kiểm Thử</div></div>
                <div className="progress-item fade_down" data-skill="Marketing" data-value={80} style={{background: 'conic-gradient(rgb(255, 219, 89) 80%, rgb(237, 240, 244) 80%)'}}><div className="skill-label">Tiếp Thị</div></div>
                <div className="progress-item fade_down" data-skill="Photography" data-value={76} style={{background: 'conic-gradient(rgb(111, 57, 253) 76%, rgb(237, 240, 244) 76%)'}}><div className="skill-label">Nhiếp Ảnh</div></div>
              </div>
            </div>
            <div className="coding-skill-section">
              <h2 className="creative brand pb-0 fade_down">Kỹ Năng <span>Thiết Kế</span></h2>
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
              <h2 className="creative pb-0 fade_down">Giải Thưởng.</h2>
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
                          <p className="award-winner-text">Người Chiến Thắng</p>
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
                          <p className="award-winner-text">Đề Cử</p>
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
                          <p className="award-winner-text">Người Chiến Thắng</p>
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
                          <p className="award-winner-text">Người Chiến Thắng</p>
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
          {/* ====================================== Section Seven ===================================== */}
          <section className="section-Seven active_menus" id="pricingPlan">
            <h2 className="creative brand pb-0 fade_down">Bảng Giá <span>Kế Hoạch</span></h2>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box">
                  <img src="./public/assets/images/basic-plain.svg" alt="basic-plain" />
                  <p className="basic-plain-text">Gói Cơ Bản</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">25<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát Triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát Triển Di Động</h3>
                  <h3 className="pricing-plaines-name">Quảng Cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết Kế Đồ Họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản Lý Dự Án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% thuế sẽ được bao gồm sau khi đặt giá</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box2">
                  <img src="./public/assets/images/strandard-plan.svg" alt="strandard-plan" />
                  <p className="basic-plain-text">Gói Tiêu Chuẩn</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">75<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát Triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát Triển Di Động</h3>
                  <h3 className="pricing-plaines-name">Quảng Cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết Kế Đồ Họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản Lý Dự Án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% thuế sẽ được bao gồm sau khi đặt giá</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main mb-0 zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box3">
                  <img src="./public/assets/images/gold-plan.svg" alt="gold-plan" />
                  <p className="basic-plain-text">Gói Vàng</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">125<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát Triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát Triển Di Động</h3>
                  <h3 className="pricing-plaines-name">Quảng Cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết Kế Đồ Họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản Lý Dự Án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">10% thuế sẽ được bao gồm sau khi đặt giá</p>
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
                    <p className="spce-in-text text-gallery">Chọn Gói</p>
                    <form id="select-plan">
                      <div className="input-main">
                        <div className="labal-input">
                          <p className="labal">TÊN*</p>
                          <input type="text" placeholder="Họ Và Tên Đầy Đủ Của Bạn" name="YourName" autoComplete="off" />
                        </div>
                        <div className="labal-input">
                          <p className="labal">EMAIL*</p>
                          <input type="text" placeholder="Địa Chỉ Email Của Bạn" name="EmailID" autoComplete="off" />
                        </div>
                      </div>
                      <div className="input-main m-0">
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Điện Thoại*</p>
                            <input type="text" placeholder="Số Điện Thoại" name="subject" autoComplete="off" />
                          </div>
                        </div>
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Chọn Gói*</p>
                            <div className="wrapper">
                              <div className="formDropDown">Chọn Gói
                                <img className="arrow-icon-form" src="./public/assets/images/down-arrow.svg" alt="arrow-icon-form" />
                              </div>
                              <div className="position-relative">
                                <ul className="formDropDown-ul-list">
                                  <li>
                                    <a href="javascript:void(0)">Gói Cơ Bản -
                                      $25/tháng</a>
                                  </li>
                                  <li>
                                    <a href="javascript:void(0)">Gói Tiêu Chuẩn -
                                      $75/tháng
                                    </a>
                                  </li>
                                  <li><a href="javascript:void(0)">Gói Vàng -
                                      $125/tháng</a></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="submit-btn-main">
                        <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn">Gửi
                          <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                        </a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ====================================== Section Eight ===================================== */}
          <section className="section-eight active_menus" id="blog">
            <h3 className="creative brand fade_down">Blog <span>Mới Nhất</span></h3>
            <h3 className="visionary fade_down">Khách hàng hạnh phúc của chúng tôi đưa ra phản hồi có tác động và tích cực về
              dịch vụ hỗ trợ khách hàng & v.v.</h3>
            <div className="row blog-row">
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">31 Tháng 3, 2025</p>
                  <h3 className="blog-title">7 Ngôn Ngữ Phát Triển Web Tuyệt Vời Để Học Năm Nay</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img1.jpg" alt="blog-img1" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">25 Tháng 3, 2025</p>
                  <h3 className="blog-title">Cách Tối Ưu Hóa Website Của Bạn Để Có Hiệu Suất Tốt Hơn</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img2.jpg" alt="blog-img2" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">20 Tháng 3, 2025</p>
                  <h3 className="blog-title">8 Mẹo Để Cải Thiện Kỹ Năng Phát Triển Web Của Bạn Trong Năm 2025</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img3.jpg" alt="blog-img3" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">15 Tháng 3, 2025</p>
                  <h3 className="blog-title">5 Framework Phát Triển Web Tuyệt Vời Để Học Trong Năm 2025</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img4.jpg" alt="blog-img4" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">10 Tháng 3, 2025</p>
                  <h3 className="blog-title">Hướng Dẫn Trở Thành Nhà Phát Triển Full-Stack</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img5.jpg" alt="blog-img5" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">01 Tháng 3, 2025</p>
                  <h3 className="blog-title">Cách Xây Dựng Ứng Dụng Desktop Với HTML, CSS Và JavaScript</h3>
                  <p className="Integer-blog">Integer ultrices potenti ornare pulvinar id ultrices nec.
                    Amet ornare vestibulum in cursus. Ut a at posuere mauris aenean a purus aliquet.
                  </p>
                  <img className="blog-img" src="./public/assets/images/blog-img6.jpg" alt="blog-img6" />
                </div>
              </div>
            </div>
            <div className="load-more-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn">
                Tải Thêm <img src="./public/assets/images/load-more.svg" alt="load-more" />
              </a>
            </div>
          </section>
          {/* Blog Modal */}
          <div className="modal fade" id="BlogModal" tabIndex={-1} aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header">
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                </div>
                <div className="modal-body">
                  <div className="date-tag-eye-main">
                    <p className="date-blog">
                      <img src="./public/assets/images/calendar-clock.svg" alt="calendar-clock" /> 01 Tháng 3, 2025
                    </p>
                    <p className="date-blog"><img src="./public/assets/images/tag.svg" alt="tag" />SEO</p>
                    <p className="date-blog"><img src="./public/assets/images/eye.svg" alt="eye" />1.2k</p>
                  </div>
                  <h2 className="simple-steps">Cách Tối Ưu Hóa Website Của Bạn Để Có Hiệu Suất Tốt Hơn</h2>
                  <img className="single-blog" src="./public/assets/images/single-blog.jpg" alt="single-blog" />
                  <p className="fusc mt-0">In pharetra lectus porttitor eros massa sit mattis quis.
                    Ultricies sed cras arcu integer nisi aliquam. Nibh consequat dignissim iaculis
                    auctor tortor aliquam. Condimentum orci consectetur risus vel vitae sit ipsum eu
                    amet. Elit risus scelerisque sit semper. Eu faucibus at diam pellentesque tortor
                    bibendum nec ullamcorper. Morbi sem quis porttitor suspendisse hendrerit quis
                    rhoncus porttitor in. Sed eros amet bibendum odio lacus eu. Elit volutpat vitae
                    massa id.
                  </p>
                  <div className="qoute-box">
                    <h2>Giữa sự hỗn loạn của cuộc sống, hãy để ngôi nhà của bạn trở thành một vũ điệu nhẹ nhàng tinh thể của ngọn lửa
                      và năng lượng tạo ra một thiên đường của sự tĩnh lặng và phép thuật thuần khiết.</h2>
                    <p className="Michel">Michel Clarck</p>
                  </div>
                  <p className="fusc">Pretium orci quam volutpat tortor dignissim fames tellus. Pulvinar
                    pellentesque ut massa adipiscing neque risus tempor. Egestas molestie nibh amet
                    sodales aliquam. Feugiat at interdum nibh enim ornare. Accumsan sodales
                    adipiscing fringilla eget nulla. Eget nunc consequat non praesent pharetra nibh
                    arcu vulputate arcu. Auctor venenatis elementum sed tincidunt duis pretium
                    ultrices. Nibh pharetra ut sed ipsum.
                  </p>
                  <div className="plan-body">
                    <ul>
                      <li>In pharetra lectus porttitor eros massa sit mattis quis.</li>
                      <li>Ultricies sed cras arcu integer nisi aliquam.</li>
                      <li>Nibh consequat dignissim iaculis auctor tortor aliquam.</li>
                      <li>Condimentum orci consectetur risus vel vitae sit ipsum eu amet.</li>
                      <li>Eu faucibus at diam pellentesque tortor bibendum nec ullamcorper.</li>
                    </ul>
                  </div>
                  <div className="media-main single-blog-media">
                    <a href="https://www.facebook.com/" className="media-icons">
                      <img src="./public/assets/images/facebook.svg" alt="facebook" />
                    </a>
                    <a href="https://www.instagram.com/" className="media-icons">
                      <img src="./public/assets/images/insta.svg" alt="insta" />
                    </a>
                    <a href="https://x.com/" className="media-icons">
                      <img src="./public/assets/images/twitter.svg" alt="twitter" />
                    </a>
                    <a href="https://www.behance.net/" className="media-icons">
                      <img src="./public/assets/images/behance.svg" alt="behance" />
                    </a>
                    <a href="https://dribbble.com/" className="media-icons">
                      <img src="./public/assets/images/dribbale.svg" alt="dribbale" />
                    </a>
                    <a href="https://www.linkedin.com/" className="media-icons">
                      <img src="./public/assets/images/linkdin.svg" alt="linkdin" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ====================================== Section Nine ===================================== */}
          <section className="section-nine active_menus" id="contact">
            <h3 className="creative brand fade_down">Hãy Nói Chuyện <span> Với Chúng Tôi</span></h3>
            <h3 className="visionary fade_down">Chúng tôi là công ty sáng tạo hàng đầu về xây dựng thương hiệu. Chúng tôi cung cấp một
              loạt đầy đủ các dịch vụ để giúp khách hàng cải thiện thứ hạng công cụ tìm kiếm và thúc đẩy nhiều
              lưu lượng truy cập hơn đến website của họ.</h3>
            <div className="contact-box-grid">
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="./public/assets/images/call.svg" alt="call" /> Gọi
                  Cho Chúng Tôi
                </p>
                <p className="day-time">Thứ Hai đến Thứ Sáu 8:30 - 17:00</p>
                <a href="tel:(+1)5623894336" className="call-num">
                  <p>(+1) 5623 894 336</p>
                </a>
              </div>
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="./public/assets/images/email.svg" alt="call" /> Chat
                  Với Chúng Tôi
                </p>
                <p className="day-time">Đội ngũ thân thiện của chúng tôi ở đây để giúp đỡ.</p>
                <a href="mailto:hello@aryaStone.com" className="call-num">
                  <p>hello@aryaStone.com</p>
                </a>
              </div>
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="./public/assets/images/loaction.svg" alt="loaction" /> Ghé Thăm Chúng Tôi
                </p>
                <p className="day-time">Hãy đến nói xin chào tại văn phòng chính của chúng tôi.</p>
                <p className="call-num">180 East 45th Street 17, New York, NY 10065</p>
              </div>
            </div>
            <iframe className="map-iframe" src="./public/assets/images/embed.html" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
            </iframe>
            <h3 className="creative brand got">Có Ý Tưởng? <span> Chúng tôi có kỹ năng</span></h3>
            <h3 className="visionary">Chúng tôi là công ty sáng tạo hàng đầu về xây dựng thương hiệu. Chúng tôi cung cấp một loạt đầy đủ các
              dịch vụ để giúp khách hàng cải thiện thứ hạng công cụ tìm kiếm và thúc đẩy nhiều lưu lượng truy cập hơn đến
              website của họ.</h3>
            <form>
              <div className="input-main">
                <div className="labal-input">
                  <p className="labal">TÊN*</p>
                  <input type="text" placeholder="Họ Và Tên Đầy Đủ Của Bạn" name="YourName" autoComplete="off" />
                </div>
                <div className="labal-input">
                  <p className="labal">EMAIL*</p>
                  <input type="text" placeholder="Địa Chỉ Email Của Bạn" name="EmailID" autoComplete="off" />
                </div>
              </div>
              <div className="input-main">
                <div className="labal-input">
                  <p className="labal">CHỦ ĐỀ*</p>
                  <input type="text" placeholder="Chủ Đề Của Bạn" name="subject" autoComplete="off" />
                </div>
              </div>
              <div className="input-main">
                <div className="labal-input">
                  <p className="labal">TIN NHẮN*</p>
                  <input type="text" placeholder="Viết Tin Nhắn Của Bạn..." name="message" autoComplete="off" />
                </div>
              </div>
              <div className="download-btn">
                <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn">
                  Gửi Tin Nhắn <img src="./public/assets/images/right-arrow.svg" alt="right-arrow" />
                </a>
              </div>
            </form>
          </section>
          {/* ====================================== Footer ===================================== */}
          <Footer/>
        </div>
      </div>
    </div>
  </div>
  {/* ====================================== Bottom To Top Button ===================================== */}
  <button className="bottom-top-button" style={{display: 'none'}}><img src="./public/assets/images/arrow-up.svg" alt="arrow-up" /></button>
  {/* ====================================== Bottom To Top Button End ===================================== */}
</div>

    </>
  )
}

export default App