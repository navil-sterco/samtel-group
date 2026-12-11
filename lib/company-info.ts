import { apiGet } from './api';

export type CompanyTab = {
    id: number;
    slug: string;
    name: string;
};

export type CompanyFile = {
    name: string | null;
    pdf: string | null;
    display_order: number;
};

export type CompanyData = {
    'company-info-category': string | null;
    title: string | null;
    details: string | null;
    files: CompanyFile[];
};

type ApiResponse = {
    status: boolean;
    tabs: CompanyTab[];
    active: number | null;
    data: CompanyData | null;
};

// Slug is optional: no slug = first tab
export async function getCompanyInfo(slug?: string) {
    const path = slug ? `/company-information/${slug}` : "/company-information";
    const res = await apiGet<ApiResponse>(path);

    return res?.status ? res : null;
}