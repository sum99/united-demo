export default async function searchImageLinks(query: string): Promise<string[]> {
  const apiKey: string = 'AIzaSyAjvVK2dOFPX9pPKoYIYBfT4dv_4rzlDnw'; // Replace with your API key
  const cx: string = 'b5efd24296864480d'; // Replace with your Custom Search Engine ID
  const baseUrl: string = 'https://www.googleapis.com/customsearch/v1';

  const url: string = `${baseUrl}?key=${apiKey}&cx=${cx}&imgSize=large&searchType=image&q=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();

    const imageLinks: string[] = data.items.map((item: any) => item.link);

    return imageLinks;
  } catch (error) {
    console.error('Error fetching images:', error);
    return []; // Return empty array on error
  }
}
