import PdfCard from "./PdfCard";
import { InvestorItem, groupByYear, groupByQuarter, chunk, fmtDate } from "@/lib/investors";

// Annual Reports
export function Cards({ items }: { items: InvestorItem[] }) {
  return (
    <div className="investor-content">
      <div className="anul_grid annual-reports fade-up" data-delay="0.3" data-duration="1.4">
        {items.map((item, i) => (
          <PdfCard key={i} item={item} withImage subtitle={item.financial_year ?? ""} />
        ))}
      </div>
    </div>
  );
}

// Financial Results, Share Holding Patterns
export function Quarterly({ items }: { items: InvestorItem[] }) {
  return (
    <>
      {groupByYear(items).map(([fy, list]) => (
        <div key={fy} className="quarterly fade-up" data-delay="0.3" data-duration="1" data-year={fy}>
          <h4 className="year-title">{fy}</h4>
          {chunk(groupByQuarter(list), 4).map((row, r) => (
            <div key={r} className="quarterly-list">
              {row.map(({ quarter, docs }) => (
                <div key={quarter} className="quarterly-bx">
                  <div className="quarterly-txt">
                    <h5>{quarter}</h5>
                  </div>
                  <div className="anul_grid quarterly-results">
                    {docs.map((d, i) => (
                      <PdfCard key={i} item={d} subtitle={fmtDate(d.year)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

// Intimation to Stock Exchange and the other PDF lists
export function PdfList({ items }: { items: InvestorItem[] }) {
  return (
    <>
      {groupByYear(items).map(([fy, list]) => (
        <div
          key={fy}
          className="anul_grid quarterly-results fade-up"
          data-delay="0.3"
          data-duration="1.3"
          data-year={fy}
        >
          <h4 className="year-title">{fy}</h4>
          {list.map((d, i) => (
            <PdfCard key={i} item={d} subtitle={fmtDate(d.year)} />
          ))}
        </div>
      ))}
    </>
  );
}

// Notice of Board Meeting (editor text)
export function Notice({ items }: { items: InvestorItem[] }) {
  return (
    <>
      {items
        .filter((i) => i.editor)
        .map((i, k) => (
          <div key={k} dangerouslySetInnerHTML={{ __html: i.editor! }} />
        ))}
    </>
  );
}