import VideoLightbox from "@/components/VideoLightbox";
import Link from "next/link";
export const metadata = { title: "Samtel Group" };
export default function Page() {
  return (
    <>
    <div className="banner-bg">

      <section className="home_banner2 d-none">
        <div className="banner_caption">
          <div className="container-group">
            <div className="banner_title">
              <p>
                <b>{"50 Years"}</b>
                {" of partnering in "}
              </p>
              <p>{"India’s success story"}</p>
              <em>
                {
                  "India’s Leading High-Technology Design, Development and Manufacturing"
                }
              </em>
            </div>
          </div>
        </div>
      </section>

 <section className="home_banner2 main-banner">
            <div className="container-full">
                <div className="banner-list">

                    <div className="banner-text">
                        <h1>
                            <span>50 Years</span> of partnering in India’s success story
                        </h1>
                        <p>
                  "India’s Leading High-Technology Design, Development and Manufacturing"</p>

                    </div>

                    <div className="banner-slide">
                               <video autoPlay muted loop playsInline>
    <source src="images/video.mp4" type="video/mp4" />
</video>
                    </div>

                </div>
            </div>
        </section>


      <section className="experiance_location">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <div className="experties_boxes">
              <div
                className="epxert_item fade-up"
                data-delay="0.3"
                data-duration="1"
              >
                <h3>
                  {"50 "}
                  <sup>{"+"}</sup>
                </h3>
                <p>{"Years of"} <br/>{"Experience"}</p>
              </div>
              <div
                className="epxert_item fade-up"
                data-delay="0.3"
                data-duration="1.4"
              >
                <h3>
                  {"100 "}
                  <sup>{"+"}</sup>
                </h3>
                <p>{"Products Designed in Our Labs"}</p>
              </div>
              <div
                className="epxert_item fade-up"
                data-delay="0.3"
                data-duration="1.8"
              >
                <h3>{"$100"} <sup>{"M"}</sup></h3>
                <p>{"Worth of Products Supplied to Global Customers"}</p>
              </div>
              <div
                className="epxert_item fade-up"
                data-delay="0.3"
                data-duration="2.2"
              >
                <h3>{"1M"} <sup>{"+"}</sup></h3>
                 
                <p>{"Flying Hours of Our Avionics Products"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
  
      <section className="home_line">
        <div className="down_btn">
          <div className="line-section">
            <div className="line-wrap">
              <span className="line-progress"></span>
            </div>
          </div>
        </div>
      </section>
          </div>
      <section className="who_we">
        <div className="container">
          <div className="font_title">
            <p className="fade-up" data-delay="0.4" data-duration="1">
              {"OUR DIVISIONS"}
            </p>
            <blockquote className="fade-up" data-delay="0.4" data-duration="1">
              {"Diversified Companies Driving Innovation in "}
              <br />
              <b>{"Electronics, Defense & Industrial Solutions"}</b>
            </blockquote>
          </div>
        </div>
        <div
          className="portfolio-grid fade-up"
          data-delay="0.4"
          data-duration="1"
        >
          <div className="grid-row-top">
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/airborne.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img
                    src="/images/defence-avionics.webp"
                    className="img-fluid"
                  />
                </figure>
                <h3>{"Defence & Avionics"}</h3>
                <p>
                  {
                    "Supporting mission-critical airborne operations through indigenous avionics.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <Link href="https://www.samtelavionics.com/category/airborne-solutions" target="_blank" className="streched_link"></Link>
              </div>
            </div>
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/railways1.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img
                    src="/images/railway-electronics.webp"
                    className="img-fluid"
                  />
                </figure>
                <h3>{"Railway Electronics"}</h3>
                <p>
                  {
                    "Powering connected, intelligent, and efficient railway operations through.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="https://www.samtelavionics.com/category/railway-electronics" target="_blank" className="streched_link"></Link>
            </div>
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/land.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img src="/images/optronics.webp" className="img-fluid" />
                </figure>
                <h3>{"Optronics"}</h3>
                <p>
                  {
                    "Integrated EO/IR, imaging, tracking, stabilization and precision-motion capabilities.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="https://www.samtelavionics.com/category/land-solutions" target="_blank" className="streched_link"></Link>
            </div>
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/space.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img src="/images/satellite.webp" className="img-fluid" />
                </figure>
                <h3>{"Space & Satellite Communications"}</h3>
                <p>
                  {
                    "Advancing capabilities for a connected, intelligent, and increasingly space-enabled.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="https://www.samtelavionics.com/category/space-satellite-systems" target="_blank" className="streched_link"></Link>
            </div>
          </div>
          <div className="grid-row-bottom">
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/unmanned.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img
                    src="/images/unmanned-systems1.webp"
                    className="img-fluid"
                  />
                </figure>
                <h3>{"Unmanned Systems (UAVs & Drones)"}</h3>
                <p>
                  {
                    "Advancing autonomous capabilities through UAV technologies, mission-ready systems.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="https://www.samtelavionics.com/category/unmanned-solutions" target="_blank" className="streched_link"></Link>
            </div>
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/education-new.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img src="/images/education.webp" className="img-fluid" />
                </figure>
                <h3>{"Education"}</h3>
                <p>
                  {
                    "As a key focus area of Samtel's social responsibility efforts for nearly four decades.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="https://samtel.vercel.app/sustainability-csr" target="_blank" className="streched_link"></Link>
            </div>
            <div className="system-tile">
              <div
                className="tile-backdrop"
                style={
                  {
                    backgroundImage: "url('/images/legacy-new.webp')",
                  } as React.CSSProperties
                }
              ></div>
              <div className="tile-info-wrapper">
                <figure>
                  <img
                    src="/images/legacy-business.webp"
                    className="img-fluid"
                  />
                </figure>
                <h3>{"Legacy Business"}</h3>
                <p>
                  {
                    "Samtel’s well-established history of being India’s largest integrated manufacturer of a wide range.."
                  }
                </p>
              </div>
              <div className="tile-action-trigger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6L15 12L9 18"
                    stroke=""
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <Link href="/legacy-business" className="streched_link"></Link>
            </div>
                  <div className="mb_ind_grid">
                    <blockquote>Learn more about industrial sectors</blockquote>
                    <div className="mobile-trigger">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 6L15 12L9 18" stroke="" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </div>
                    <Link className="streched_link" href="https://samtel.vercel.app/industries" target="_blank">link</Link>
                  </div>

          </div>
        </div>
      </section>
      <section
        className="happenings-section fade-up"
        data-delay="0.4"
        data-duration="1"
      >
        <div className="container">
          <div className="happening-header">
            <div className="font_title">
              <p className="fade-up" data-delay="0.4" data-duration="1">
                {"HAPPENINGS"}
              </p>
              <blockquote
                className="fade-up"
                data-delay="0.5"
                data-duration="1"
              >
                {"News, Events, Insight and more"}
              </blockquote>
            </div>
            <Link
              href="https://www.samtelavionics.com/media/press-coverage" target="_blank"
              className="more_btn fade-up"
              data-delay="0.6"
              data-duration="1"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </Link>
          </div>
              <div
          className="slider-outer-wrapper fade-up"
          data-delay="0.7"
          data-duration="1"
        >
          <div className="swiper happenings-slider">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="happening-image">
                  <img
                    src="/images/news2.webp"
                    className="img-fluid"
                    alt="Samtel Avionics"
                  />
                </div>
                <div className="happening-content">
                  <h3>
                    {
                      "Samtel Avionics and BULL Co., Ltd. Advance Space Debris Collaboration"
                    }
                  </h3>
                  <span className="happening-date">{"October 15, 2026"}</span>
                </div>
                <Link className="streched_link" href="/images/module_1793258220_6ae2f2ec1bf62.pdf" target="_blank"></Link>
              </div>
              <div className="swiper-slide">
                <div className="happening-image">
                  <img
                    src="/images/news4.webp"
                    className="img-fluid"
                    alt="Samtel Avionics"
                  />
                  <div className="happening-video-play" aria-hidden="true"> <img 
                  alt="video icon" src="/images/videopausebtn.svg"></img>

                  </div>
                </div>
                <div className="happening-content">
                  <h3>
                    {
                      "Mr Puneet Kaura in conversation at the Times Network National Defence Conclave"
                    }
                  </h3>
                  <span className="happening-date">{"October 15, 2026"}</span>
                </div>
                {/* <Link className="streched_link" href="#"></Link> */}
                <VideoLightbox href="https://www.youtube.com/watch?v=22xOrJqzTuY" />
              </div>
              <div className="swiper-slide">
                <div className="happening-image">
                  <img
                    src="/images/news3.webp"
                    className="img-fluid"
                    alt="Samtel Avionics"
                  />
                </div>
                <div className="happening-content">
                  <h3>
                    {
                      "Samtel Avionics appoints Mr. Sharan Mehta as Group President & Chief Strategy Officer"
                    }
                  </h3>
                  <span className="happening-date">{"October 12, 2026"}</span>
                </div>
                <Link className="streched_link" href="/images/module_1793258566_6ae2f446015be.pdf" target="_blank"></Link>
              </div>
{/*               
              <div className="swiper-slide">
                <div className="happening-image">
                  <img
                    src="/images/news1.webp"
                    className="img-fluid"
                    alt="Samtel Avionics"
                  />
                </div>
                <div className="happening-content">
                  <h3>
                    {
                      "Samtel Avionics brings in Bharti Airtel veteran Akhil Gupta to drive Space, Satellite and UAV Expansion"
                    }
                  </h3>
                  <span className="happening-date">{"July 31, 2026"}</span>
                </div>
                <Link className="streched_link" href="/images/module_1793258352_6ae2f370ac30a.pdf" target="_blank"></Link>
              </div> */}
            </div>
          </div>
        </div>

        </div>
    
      </section>
      <section
        className="samtel_social fade-up"
        data-delay="0.4"
        data-duration="1"
      >
        <div className="container-group">
          <h4>{"SAMTEL SOCIAL"}</h4>
          <div className="row">
            <div
              className="col-lg-4 fade-up"
              data-delay="0.7"
              data-duration="1"
            >
              <div className="scoail_item">
                <div className="scoicl_icon">
                  <figure>
                    <img src="/images/linkdin_img.svg" className="img-fluid" />
                  </figure>
                </div>
                <div className="social_box">
                  <h5>{"Business today goes beyond markets"}</h5>
                  <p>
                    {
                      "Samtel Avionics recently participated in a closed-door discussion with the CII National\n                                Council and CII Northern Region,"
                    }
                  </p>
                  <figure>
                    <img src="/images/social_pic1.webp" className="img-fluid" />
                  </figure>
                </div>
                <Link className="streched_link" href="#"></Link>
              </div>
            </div>
            <div
              className="col-lg-4 fade-up"
              data-delay="0.7"
              data-duration="1.3"
            >
              <div className="scoail_item">
                <div className="scoicl_icon">
                  <figure>
                    <img src="/images/x-icon1.svg" className="img-fluid" />
                  </figure>
                </div>
                <div className="social_box">
                  <h6>{"Posts from Samtel"}</h6>
                  <figure>
                    <img src="/images/social_pic2.webp" className="img-fluid" />
                  </figure>
                </div>
                <Link className="streched_link" href="#"></Link>
              </div>
            </div>
            <div
              className="col-lg-4 fade-up"
              data-delay="0.7"
              data-duration="1.6"
            >
              <div className="scoail_item">
                <div className="scoicl_icon">
                  <figure>
                    <img src="/images/youtube-icon.svg" className="img-fluid" />
                  </figure>
                </div>
                <div className="social_box">
                  <figure>
                    <img src="/images/social_pic3.webp" className="img-fluid" />
                  </figure>
                </div>
                <Link className="streched_link" href="#"></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </>
  );
}

