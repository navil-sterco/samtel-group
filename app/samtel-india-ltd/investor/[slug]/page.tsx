import Link from "next/link";
import { notFound } from "next/navigation";
import FinancialYearFilter from "@/components/FinancialYearFilter";
import { getInvestorPage } from "@/lib/investors";
import { Cards, Quarterly, PdfList, Notice } from "@/components/investor/Layouts";

const layouts = {
    cards: Cards,
    quarterly: Quarterly,
    "pdf-list": PdfList,
    notice: Notice,
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const { types } = await getInvestorPage(slug);
    const type = types.find((t) => t.slug === slug);
    return { title: type ? `${type.name} | Investor Information` : "Investor Information" };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const { types, items, years } = await getInvestorPage(slug);

    const type = types.find((t) => t.slug === slug);
    if (!type) notFound();

    const Content = layouts[type.layout] ?? PdfList;
    const hasContent = type.layout === "notice" ? items.some((i) => i.editor) : items.length > 0;

    return (
        <>
            <section className="inner-section">
                <div className="container">
                    <div className="col-lg-10 mx-auto">
                        <div className="inner-text">
                            <h1 className="fade-up" data-delay="0.3" data-duration="1">
                                {"Investor Information"}
                            </h1>
                            <blockquote className="fade-up" data-delay="0.3" data-duration="1.4">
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
                            style={{ "--bs-breadcrumb-divider": "'>'" } as React.CSSProperties}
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
                                    <Link href={`/samtel-india-ltd/investor/${types[0].slug}`}>{"Investors"}</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    {type.name}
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
                                {types.map((t) => (
                                    <li key={t.slug} className={`tab-item ${t.slug === slug ? "active" : ""}`}>
                                        <Link href={`/samtel-india-ltd/investor/${t.slug}`}>{t.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pro_tab">
                            <div className="tab_content_wrapper active">
                                {type.layout !== "notice" && years.length > 0 && (
                                    <div className="filter-new">
                                        <FinancialYearFilter id={`${slug}-year`} years={years} />
                                    </div>
                                )}
                                <h3 className="fade-up" data-delay="0.3" data-duration="1">
                                    {type.name}
                                </h3>
                                {hasContent ? (
                                    <Content items={items} />
                                ) : (
                                    <div className="notice-text">
                                        <p className="fade-up" data-delay="0.3" data-duration="1">
                                            Coming soon...
                                        </p>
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
                            <Link href="/samtel-india-ltd/company-information" className="cta-btn1">
                                Company Information
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}