import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompanyInfo } from "@/lib/company-info";

export const metadata = { title: "Company Information" };

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
    const { slug } = await params;
    console.log("PAGE HIT, slug =", slug);
    const res = await getCompanyInfo(slug?.[0]);
    console.log("API RESULT =", res);
    if (!res) notFound();

    const { tabs, active, data } = res;
    const activeTab = tabs.find((t) => t.id === active);

    const hasDetails = !!data?.details;
    const hasFiles = !!data?.files && data.files.length > 0;

    return (
        <>
            <section className="inner-section">
                <div className="container">
                    <div className="col-lg-10 mx-auto">
                        <div className="inner-text">
                            <h1 className="fade-up" data-delay="0.3" data-duration="1">
                                {"Company Information"}
                            </h1>
                            <blockquote
                                className="fade-up"
                                data-delay="0.3"
                                data-duration="1.4"
                            >
                                {
                                    "Samtel India Ltd. was set up in 1981 to manufacture picture tubes for black & white televisions. However, due to change in technology and advent of new age televisions, the Company closed all its television picture tube manufacturing units."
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
                                    <Link href="/">{"Home"}</Link>
                                </li>
                                <li className="breadcrumb-item">
                                    <Link href="/samtel-india-ltd">{"Samtel India Limited"}</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    {"Company Information"}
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
                                {tabs.map((t) => (
                                    <li
                                        key={t.id}
                                        className={`tab-item ${t.id === active ? "active" : ""}`}
                                    >
                                        <Link href={`/samtel-india-ltd/company-information/${t.slug}`}>
                                            {t.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pro_tab">
                            <div className="tab_content_wrapper active">
                                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                                    {activeTab?.name}
                                </h3>


                                {/* Text from the editor */}
                                {hasDetails &&
                                    (data!.details!.includes("notice-text") ? (
                                        <div dangerouslySetInnerHTML={{ __html: data!.details! }} />
                                    ) : (
                                        <div
                                            className="notice-text"
                                            dangerouslySetInnerHTML={{ __html: data!.details! }}
                                        />
                                    ))}

                                {/* PDF files, already sorted by display_order from the API */}
                                {hasFiles && (
                                    <div className="anul_grid quarterly-results fade-up" data-delay="0.3" data-duration="1">
                                        {data!.files.map((f, i) => (
                                            <div key={i} className="pdf-img">
                                                <figure>
                                                    <figcaption>
                                                        <div className="pdf-text">
                                                            <p>{f.name}</p>
                                                        </div>
                                                        <img src="/images/pdficon.svg" alt="PDF Icon" />
                                                    </figcaption>
                                                </figure>
                                                <Link href={f.pdf || "#"} className="streched_link" target="_blank" rel="noopener"></Link>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Nothing for this tab */}
                                {!hasDetails && !hasFiles && (
                                    <div className="notice-text">
                                        <p>Coming soon</p>
                                    </div>
                                )}


                            </div>
                        </div>


                    </div>
                </div>
            </section>

            <section className="investor-btn">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <Link href="/samtel-india-ltd/investor/annual-reports" className="cta-btn1">
                                Investor Information
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}