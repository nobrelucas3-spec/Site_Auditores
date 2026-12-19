import { supabase } from './supabaseClient';

// O bucket "documents" é privado: os arquivos abrem por link temporário assinado.
// Anônimos só conseguem assinar documentos públicos (regras do Storage).
const SIGNED_URL_SECONDS = 60 * 60 * 4;

const extractPath = (url?: string | null): string | null => {
    if (!url) return null;
    const match = url.match(/\/storage\/v1\/object\/(?:public|sign|authenticated)\/documents\/([^?#]+)/);
    return match ? decodeURIComponent(match[1]) : null;
};

export async function withSignedUrls<T extends { file_url?: string | null }>(
    docs: T[]
): Promise<(T & { view_url?: string })[]> {
    if (!docs || docs.length === 0) return docs as (T & { view_url?: string })[];
    const paths = docs.map((d) => extractPath(d.file_url)).filter((p): p is string => Boolean(p));
    if (paths.length === 0) return docs as (T & { view_url?: string })[];

    const { data, error } = await supabase.storage.from('documents').createSignedUrls(paths, SIGNED_URL_SECONDS);
    if (error || !data) {
        console.error('Erro ao gerar links dos documentos:', error);
        return docs as (T & { view_url?: string })[];
    }

    const byPath = new Map<string, string>();
    data.forEach((item: any) => {
        if (item?.path && item?.signedUrl) byPath.set(item.path, item.signedUrl);
    });

    return docs.map((d) => {
        const p = extractPath(d.file_url);
        const signed = p ? byPath.get(p) : undefined;
        return { ...d, view_url: signed || d.file_url || undefined };
    });
}
