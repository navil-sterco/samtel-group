import { apiGet } from "./api";

export type Layout = "cards" | "quarterly" | "pdf-list" | "notice";

export type InvestorType = {
    slug: string;
    name: string;
    layout: Layout;
};

export type InvestorItem = {
    type: string;
    type_slug: string;
    name: string | null;
    pdf: string | null;
    image: string | null;
    year: string | null;
    financial_year: string | null;
    quarter: string | null;
    editor: string | null;
};

type ApiResponse = {
    status: boolean;
    filters: {
        types: InvestorType[];
        years: string[];
    };
    data: InvestorItem[];
};

// Load one investor type: sidebar types, year dropdown and items
export async function getInvestorPage(slug: string) {
    const res = await apiGet<ApiResponse>(`/investors/${slug}`);
    const ok = !!res?.status;

    return {
        types: ok ? res!.filters.types : [],
        years: ok ? res!.filters.years : [],
        items: ok ? res!.data : [],
    };
}

// 2025-12-09 -> 09.12.2025
export const fmtDate = (d?: string | null) =>
    d ? d.split("-").reverse().join(".") : "";

// Group items by financial year, newest first
// -> [["2025-26", items], ["2024-25", items]]
export function groupByYear(items: InvestorItem[]) {
    const map = new Map<string, InvestorItem[]>();

    for (const item of items) {
        const fy = item.financial_year ?? "Other";
        map.set(fy, [...(map.get(fy) ?? []), item]);
    }

    return [...map.entries()].sort((a, b) =>
        a[0] === "Other" ? 1 : b[0] === "Other" ? -1 : b[0].localeCompare(a[0]),
    );
}

// Group items by quarter, in order Q1 to Q4
// -> [{ quarter: "Q1", docs: [...] }, { quarter: "Q2", docs: [...] }]
export function groupByQuarter(items: InvestorItem[]) {
    return ["Q1", "Q2", "Q3", "Q4"]
        .map((q) => ({ quarter: q, docs: items.filter((i) => i.quarter === q) }))
        .filter((g) => g.docs.length > 0);
}

// Split an array into rows of N (used for two quarters per row)
export function chunk<T>(arr: T[], size: number) {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
        out.push(arr.slice(i, i + size));
    }
    return out;
}
