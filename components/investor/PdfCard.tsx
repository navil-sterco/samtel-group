import Link from "next/link";
import { InvestorItem } from "@/lib/investors";

export default function PdfCard({
  item,
  subtitle,
  withImage = false,
}: {
  item: InvestorItem;
  subtitle: string;
  withImage?: boolean;
}) {
  return (
    <div className="pdf-img" data-year={withImage ? item.financial_year ?? undefined : undefined}>
      <figure>
        {withImage && (
          <img
            src={item.image || "/images/thum.webp"}
            className="img-fluid w-100"
            alt={item.name ?? "Report"}
          />
        )}
        <figcaption>
          <div className="pdf-text">
            <p>{item.name}</p>
            <p>
              <span>{subtitle}</span>
            </p>
          </div>
          <img src="/images/pdficon.svg" alt="PDF Icon" />
        </figcaption>
      </figure>
      <Link href={item.pdf || "#"} className="streched_link" target="_blank" rel="noopener"></Link>
    </div>
  );
}