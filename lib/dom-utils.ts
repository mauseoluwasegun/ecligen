/**
 * Utility functions for safe DOM operations
 * Helps prevent parentNode and other DOM manipulation errors
 */

/**
 * Safely checks if an element exists and is connected to the DOM
 */
export function isElementConnected(element: Element | null): element is Element {
  if (!element) return false;
  
  try {
    // Check if element has a parentNode and is connected to the document
    return element.parentNode !== null && element.isConnected;
  } catch (error) {
    console.warn('Error checking element connection:', error);
    return false;
  }
}

/**
 * Safely queries for an element within a container
 */
export function safeQuerySelector<T extends Element = Element>(
  container: Element | null,
  selector: string
): T | null {
  if (!isElementConnected(container)) {
    return null;
  }
  
  try {
    return container.querySelector<T>(selector);
  } catch (error) {
    console.warn('Error querying selector:', selector, error);
    return null;
  }
}

/**
 * Safely sets innerHTML with error handling
 */
export function safeSetInnerHTML(
  element: Element | null,
  html: string,
  onError?: (error: Error) => void
): boolean {
  if (!isElementConnected(element)) {
    onError?.(new Error('Element not connected to DOM'));
    return false;
  }
  
  try {
    element.innerHTML = html;
    return true;
  } catch (error) {
    const err = error instanceof Error ? error : new Error('Unknown innerHTML error');
    console.warn('Error setting innerHTML:', err);
    onError?.(err);
    return false;
  }
}

/**
 * Safely appends a child element
 */
export function safeAppendChild(
  parent: Element | null,
  child: Element,
  onError?: (error: Error) => void
): boolean {
  if (!isElementConnected(parent)) {
    onError?.(new Error('Parent element not connected to DOM'));
    return false;
  }
  
  try {
    parent.appendChild(child);
    return true;
  } catch (error) {
    const err = error instanceof Error ? error : new Error('Unknown appendChild error');
    console.warn('Error appending child:', err);
    onError?.(err);
    return false;
  }
}

/**
 * Safely removes an element from the DOM
 */
export function safeRemoveElement(
  element: Element | null,
  onError?: (error: Error) => void
): boolean {
  if (!element) return true; // Already removed
  
  try {
    if (element.parentNode) {
      element.parentNode.removeChild(element);
    }
    return true;
  } catch (error) {
    const err = error instanceof Error ? error : new Error('Unknown removeChild error');
    console.warn('Error removing element:', err);
    onError?.(err);
    return false;
  }
}

/**
 * Safely clones a node
 */
export function safeCloneNode<T extends Node>(
  node: T | null,
  deep: boolean = true,
  onError?: (error: Error) => void
): T | null {
  if (!node) return null;
  
  try {
    return node.cloneNode(deep) as T;
  } catch (error) {
    const err = error instanceof Error ? error : new Error('Unknown cloneNode error');
    console.warn('Error cloning node:', err);
    onError?.(err);
    return null;
  }
}

/**
 * Debounced function to safely execute DOM operations
 */
export function debouncedDOMOperation(
  operation: () => void,
  delay: number = 100
): () => void {
  let timeoutId: NodeJS.Timeout;
  
  return () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      try {
        operation();
      } catch (error) {
        console.warn('Error in debounced DOM operation:', error);
      }
    }, delay);
  };
}

/**
 * Safely executes a DOM operation with retry logic
 */
export async function safeExecuteWithRetry<T>(
  operation: () => T | Promise<T>,
  maxRetries: number = 3,
  delay: number = 100
): Promise<T | null> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      console.warn(`DOM operation attempt ${attempt} failed:`, error);
      
      if (attempt === maxRetries) {
        console.error('All DOM operation attempts failed:', error);
        return null;
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }
  
  return null;
}
