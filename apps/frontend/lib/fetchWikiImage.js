export async function fetchWikiImage(name) {
  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&pithumbsize=600&origin=*&titles=${encodeURIComponent(
      name
    )}`;

    const res = await fetch(url, { 
      cache: "no-store",
      headers: {
        'Accept': 'application/json',
      }
    });

    // Check if response is actually JSON
    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      console.warn(`Wikipedia API returned non-JSON response for: ${name}`);
      return null;
    }

    const json = await res.json();

    const pages = json.query?.pages;
    const page = pages ? Object.values(pages)[0] : null;

    return page?.thumbnail?.source || null;
  } catch (err) {
    console.error("Error fetching Wikipedia image:", err.message);
    return null;
  }
}
