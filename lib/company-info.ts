import { apiGet } from './api';

export type CompanyTab = {
    id: number;
    slug: string;
    name: string;
};

export type CompanyData = {
    'company-info-category': string | null;
    title: string | null;
    details: string | null;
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