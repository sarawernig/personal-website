import { writeFileSync } from 'node:fs';

// Change this one line if papers are missing (e.g. other name spellings).
const QUERY = 'Wernig-Zorc S[Author]';

const base = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};

try {
  const search = await get(
    `${base}/esearch.fcgi?db=pubmed&retmode=json&retmax=200&sort=pub_date&term=${encodeURIComponent(QUERY)}`
  );
  const ids = search.esearchresult.idlist;
  if (ids.length === 0) throw new Error(`No results for ${QUERY}`);

  const summary = await get(`${base}/esummary.fcgi?db=pubmed&retmode=json&id=${ids.join(',')}`);
  const pubs = ids.map((id) => {
    const p = summary.result[id];
    const doi = p.articleids?.find((a) => a.idtype === 'doi')?.value;
    return {
      pmid: id,
      title: p.title,
      authors: p.authors.map((a) => a.name).join(', '),
      journal: p.source,
      date: p.pubdate,
      year: p.pubdate.slice(0, 4),
      doi,
    };
  });

  writeFileSync('src/data/publications.json', JSON.stringify(pubs, null, 2));
  console.log(`Wrote ${pubs.length} publications`);
} catch (err) {
  console.warn(`Publication fetch failed, keeping existing list: ${err.message}`);
}
