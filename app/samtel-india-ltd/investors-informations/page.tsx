import Link from "next/link";
import FinancialYearFilter from "@/components/FinancialYearFilter";

export const metadata = { title: "Investors Information" };

export default function Page() {
  return (
    <>
      <section className="inner-section">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <div className="inner-text">
              <h1
                className="fade-up"
                data-delay="0.3"
                data-duration="1"
                style={
                  {
                    translate: "none",
                    rotate: "none",
                    scale: "none",
                    opacity: "1",
                    transform: "translate(0px, 0px)",
                  } as React.CSSProperties
                }
              >
                {"Investors Information"}
              </h1>
              <blockquote
                className="fade-up"
                data-delay="0.3"
                data-duration="1.4"
              >
                {
                  "Samtel India Limited (SIL) was incorporated on 28.06.1981 under the Indian Companies Act, 1956. SIL is a listed company and its equity shares are listed at BSE Ltd. "
                }
              </blockquote>
            </div>
          </div>
        </div>
      </section>
      <section className="breadcrumb-sec">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <nav
              style={
                { "--bs-breadcrumb-divider": "'>'" } as React.CSSProperties
              }
              aria-label="breadcrumb"
              className="fade-up"
              data-delay="0.3"
              data-duration="1"
            >
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link href="#">{"Home"}</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href="#">{"Investors"}</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  {"Investors Information"}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>
      <section className="products_systems_detail">
        <div className="container">
          <div className="products_systems_detail_grd">
            <div className="prodcut-nav">
              <ul>
                <li className="tab-item active" data-category="airborne">
                  <Link href="/investors-informations">{"Annual Reports"}</Link>
                </li>
                <li className="tab-item" data-category="naval">
                  <Link href="/samtel-india-ltd/financial-results">{"Financial Results"}</Link>
                </li>
                <li className="tab-item" data-category="land">
                  <Link href="/samtel-india-ltd/intimation-to-stock-exchange">
                    {"Intimation to Stock Exchange"}
                  </Link>
                </li>
                <li className="tab-item" data-category="optronics">
                  <Link href="#">{"Notice of Board Meeting "}</Link>
                </li>
                <li className="tab-item" data-category="space">
                  <Link href="#">
                    {"Newspaper Advertisement for Shareholders"}
                  </Link>
                </li>
                <li className="tab-item" data-category="unmanned">
                  <Link href="#">
                    {"Newspaper Advertisement Financial Results"}
                  </Link>
                </li>
                <li className="tab-item" data-category="railways">
                  <Link href="#">{"Share Holding Patterns"}</Link>
                </li>
                <li className="tab-item" data-category="testBench">
                  <Link href="#">
                    {"Secretarial Compliance Report for Equity Capital"}
                  </Link>
                </li>
                <li className="tab-item" data-category="customSolution">
                  <Link href="#">{"Notice To the Members"}</Link>
                </li>
                <li className="tab-item" data-category="corporate">
                  <Link href="#">{" Corporate Governance Report"}</Link>
                </li>
                <li className="tab-item" data-category="annual">
                  <Link href="#">{"Annual Compliance Report"}</Link>
                </li>
                <li className="tab-item" data-category="members">
                  <Link href="#">{"Members meetings"}</Link>
                </li>
              </ul>
            </div>
            <div className="pro_tab">
              <div className="tab_content_wrapper active" id="tab-airborne">
                <div className="filter-new">
                  <FinancialYearFilter
                    id="annual-year"
                    years={["2024-25", "2023-24", "2022-23"]}
                  />
                </div>
                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                  {"Annual Reports"}
                </h3>
                <div className="investor-content">
                  <div
                    className="anul_grid annual-reports fade-up"
                    data-delay="0.3"
                    data-duration="1.4"
                  >
                    <div className="pdf-img" data-year="2024-25">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2024-25"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                    <div className="pdf-img" data-year="2023-24">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2023-24"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                    <div className="pdf-img" data-year="2022-23">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2022-23"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                    <div className="pdf-img" data-year="2022-23">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2022-23"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                    <div className="pdf-img" data-year="2022-23">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2022-23"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                    <div className="pdf-img" data-year="2022-23">
                      <figure>
                        <img
                          src="/images/thum.webp"
                          className="img-fluid w-100"
                          alt="Annual Report 2024-25"
                        />
                        <figcaption>
                          <div className="pdf-text">
                            <p>{"Annual Report"}</p>
                            <p>
                              <span>{"2022-23"}</span>
                            </p>
                          </div>
                          <img src="/images/pdficon.svg" alt="pdf-icon" />
                        </figcaption>
                      </figure>
                      <Link
                        href="#"
                        className="streched_link"
                        target="_blank"
                        rel="noopener"
                      ></Link>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab_content_wrapper"
                id="tab-naval"
                style={{ display: "none" } as React.CSSProperties}
              >
                <div className="filter-new">
                  <FinancialYearFilter
                    id="results-year"
                    years={["2025-26"]}
                  />
                </div>
                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                  {"Financial Results"}
                </h3>
                <div
                  className="quarterly fade-up"
                  data-delay="0.3"
                  data-duration="1"
                  data-year="2025-26"
                >
                  <h4 className="year-title">{"2025-26"}</h4>
                  <div className="quarterly-list">
                    <div className="quarterly-bx">
                      <div className="quarterly-txt">
                        <h5>{"Q1"}</h5>
                      </div>
                      <div className="anul_grid quarterly-results">
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                      </div>
                    </div>
                    <div className="quarterly-bx">
                      <div className="quarterly-txt">
                        <h5>{"Q2"}</h5>
                      </div>
                      <div className="anul_grid quarterly-results">
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="quarterly-list">
                    <div className="quarterly-bx">
                      <div className="quarterly-txt">
                        <h5>{"Q3"}</h5>
                      </div>
                      <div className="anul_grid quarterly-results">
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                      </div>
                    </div>
                    <div className="quarterly-bx">
                      <div className="quarterly-txt">
                        <h5>{"Q4"}</h5>
                      </div>
                      <div className="anul_grid quarterly-results">
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                        <div className="pdf-img">
                          <figure>
                            <figcaption>
                              <div className="pdf-text">
                                <p>{"Financial Results"}</p>
                                <p>
                                  <span>{"31.03.2026"}</span>
                                </p>
                              </div>
                              <img src="/images/pdficon.svg" alt="PDF Icon" />
                            </figcaption>
                          </figure>
                          <Link
                            href="#"
                            className="streched_link"
                            target="_blank"
                            rel="noopener"
                          ></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab_content_wrapper"
                id="tab-land"
                style={{ display: "none" } as React.CSSProperties}
              >
                <div className="filter-new">
                  <FinancialYearFilter
                    id="stock-exchange-year"
                    years={["2025-26"]}
                  />
                </div>
                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                  {"Intimation to Stock Exchange"}
                </h3>
                <div
                  className="anul_grid quarterly-results fade-up"
                  data-delay="0.3"
                  data-duration="1.3"
                  data-year="2025-26"
                >
                  <h4 className="year-title">{"2025-26"}</h4>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                  <div className="pdf-img">
                    <figure>
                      <figcaption>
                        <div className="pdf-text">
                          <p>{"Stock Exchange"}</p>
                          <p>
                            <span>{"31.03.2026"}</span>
                          </p>
                        </div>
                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                      </figcaption>
                    </figure>
                    <Link
                      href="#"
                      className="streched_link"
                      target="_blank"
                      rel="noopener"
                    ></Link>
                  </div>
                </div>
              </div>
              <div
                className="tab_content_wrapper"
                id="tab-optronics"
                style={{ display: "none" } as React.CSSProperties}
              >
                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                  {"Notice of Board Meeting"}
                </h3>
                <div className="notice-text">
                  <blockquote
                    className="fade-up"
                    data-delay="0.3"
                    data-duration="1"
                  >
                    {
                      " Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley"
                    }
                  </blockquote>
                  <p className="fade-up" data-delay="0.3" data-duration="1">
                    {
                      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. \n"
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

                <section className="investor-btn">
                  <div className="container">
                    <div className="row">
                      <div className="col-lg-12 text-center">
                     <Link
                      href="/samtel-india-ltd/company-informations"
                      className="cta-btn1"
                    >Company Information</Link>

                      </div>

                    </div>

                  </div>

                </section>


    </>
  );
}
