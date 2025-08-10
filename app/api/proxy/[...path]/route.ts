import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = 'https://ankit.up.railway.app/journal';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const awaitedParams = await params;
  return await proxyRequest(request, awaitedParams.path);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const awaitedParams = await params;
  return await proxyRequest(request, awaitedParams.path);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const awaitedParams = await params;
  return await proxyRequest(request, awaitedParams.path);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const awaitedParams = await params;
  return await proxyRequest(request, awaitedParams.path);
}

async function proxyRequest(request: NextRequest, pathSegments: string[]) {
  try {
    const path = pathSegments.join('/');
    const url = `${API_BASE_URL}/${path}`;
    
    // Get the request body if it exists
    let body;
    if (request.method !== 'GET' && request.method !== 'DELETE') {
      try {
        const text = await request.text();
        if (text) {
          body = text;
        }
      } catch (error) {
        // If body can't be read, continue without it
        body = undefined;
      }
    }

    // Forward the request to the backend
    const response = await fetch(url, {
      method: request.method,
      headers: {
        'Content-Type': 'application/json',
        // Forward authorization header if present
        ...(request.headers.get('authorization') && {
          'Authorization': request.headers.get('authorization')!
        })
      },
      ...(body && { body })
    });

    // Clone the response to avoid reading the body multiple times
    const responseClone = response.clone();
    
    // Get response headers
    const contentType = response.headers.get('Content-Type') || 'text/plain';
    
    let responseData;
    try {
      responseData = await response.text();
    } catch (error) {
      responseData = '';
    }
    
    // Return response with appropriate headers
    return new NextResponse(responseData, {
      status: responseClone.status,
      headers: {
        'Content-Type': contentType,
      }
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}