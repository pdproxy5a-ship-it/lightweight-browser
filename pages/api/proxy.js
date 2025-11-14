export default async function handler(req, res) {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  try {
    const decodedUrl = decodeURIComponent(url);
    
    // Validate URL
    if (!decodedUrl.startsWith('http')) {
      return res.status(400).json({ error: 'Invalid URL' });
    }

    const response = await fetch(decodedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 5.1; rv:52.0) Gecko/20100101 Firefox/52.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'DNT': '1',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    
    // Set appropriate headers
    res.setHeader('Content-Type', contentType || 'text/html');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle different content types
    if (contentType && contentType.includes('text/html')) {
      let html = await response.text();
      
      // Rewrite URLs to go through our proxy
      html = html.replace(
        /(href|src)=["']([^"']*)["']/gi,
        (match, attr, value) => {
          if (value.startsWith('http') || value.startsWith('//')) {
            return `${attr}="/api/proxy?url=${encodeURIComponent(value.startsWith('//') ? 'https:' + value : value)}"`;
          } else if (value.startsWith('/')) {
            const baseUrl = new URL(decodedUrl).origin;
            return `${attr}="/api/proxy?url=${encodeURIComponent(baseUrl + value)}"`;
          }
          return match;
        }
      );

      res.send(html);
    } else {
      // For other content types (images, CSS, JS), stream the response
      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));
    }

  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch the URL',
      message: error.message 
    });
  }
}

// Handle preflight requests
export async function OPTIONS(request) {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}