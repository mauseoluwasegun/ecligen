/**
 * Content cleaning utilities for search results and text processing
 */

/**
 * Clean unwanted characters and artifacts from text content
 */
export function cleanTextContent(text: string): string {
  if (!text) return '';
  
  return text
    // Remove common artifacts and unwanted symbols
    .replace(/:v\b/g, '') // Remove ":v" artifacts
    .replace(/:\w\b/g, '') // Remove other single-letter artifacts like ":a", ":b", etc.
    .replace(/\s+/g, ' ') // Normalize whitespace
    .replace(/^\s+|\s+$/g, '') // Trim leading/trailing whitespace
    // Remove other common artifacts
    .replace(/\[unhinged\]/gi, '') // Remove [unhinged] tags
    .replace(/\[filtered\]/gi, '') // Remove [filtered] tags
    .replace(/\[removed\]/gi, '') // Remove [removed] tags
    .replace(/\[deleted\]/gi, '') // Remove [deleted] tags
    // Clean up multiple spaces and punctuation
    .replace(/\s*,\s*,/g, ',') // Fix double commas
    .replace(/\s*\.\s*\./g, '.') // Fix double periods
    .replace(/\s+([,.!?;:])/g, '$1') // Fix spacing before punctuation
    .replace(/([,.!?;:])\s*([,.!?;:])/g, '$1 $2') // Fix spacing between punctuation
    // Final cleanup
    .trim();
}

/**
 * Clean search result title
 */
export function cleanTitle(title: string): string {
  return cleanTextContent(title)
    // Additional title-specific cleaning
    .replace(/^\W+/, '') // Remove leading non-word characters
    .replace(/\W+$/, '') // Remove trailing non-word characters
    .replace(/\s*\|\s*$/, '') // Remove trailing pipe separators
    .replace(/\s*-\s*$/, '') // Remove trailing dash separators
    .trim();
}

/**
 * Clean search result description
 */
export function cleanDescription(description: string): string {
  return cleanTextContent(description)
    // Additional description-specific cleaning
    .replace(/^[^\w\s]*/, '') // Remove leading non-alphanumeric characters
    .replace(/[^\w\s]*$/, '') // Remove trailing non-alphanumeric characters
    .trim();
}

/**
 * Clean search result content (for markdown rendering)
 */
export function cleanContent(content: string): string {
  return cleanTextContent(content)
    // Preserve markdown formatting while cleaning artifacts
    .replace(/\]\s*:v\b/g, ']') // Remove :v after markdown links
    .replace(/\)\s*:v\b/g, ')') // Remove :v after parentheses
    .replace(/\s*:v\s*\[/g, ' [') // Clean :v before markdown links
    .replace(/\s*:v\s*\(/g, ' (') // Clean :v before parentheses
    .trim();
}

/**
 * Clean URL for display (remove tracking parameters, etc.)
 */
export function cleanUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    
    // Remove common tracking parameters
    const trackingParams = [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
      'fbclid', 'gclid', 'ref', 'source', 'campaign'
    ];
    
    trackingParams.forEach(param => {
      urlObj.searchParams.delete(param);
    });
    
    return urlObj.toString();
  } catch {
    // If URL parsing fails, return original
    return url;
  }
}

/**
 * Clean author name
 */
export function cleanAuthor(author: string): string {
  return cleanTextContent(author)
    .replace(/^by\s+/i, '') // Remove "by" prefix
    .replace(/\s+author$/i, '') // Remove "author" suffix
    .trim();
}

/**
 * Comprehensive cleaning for search results
 */
export function cleanSearchResult(result: any) {
  return {
    ...result,
    title: cleanTitle(result.title || ''),
    description: cleanDescription(result.description || ''),
    content: cleanContent(result.content || ''),
    author: result.author ? cleanAuthor(result.author) : undefined,
    url: cleanUrl(result.url || ''),
  };
}
