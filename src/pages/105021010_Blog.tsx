const Blog = () => {
    return (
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
    );
};
export default Blog;