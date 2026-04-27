import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData();
    const file: File = data.get('image') as unknown as File;
    const productId = data.get('productId') as string;

    if (!file || !productId) {
      return NextResponse.json({ error: 'Missing file or productId' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const filename = `product-${productId}.jpg`;
    const filepath = path.join(process.cwd(), 'public', 'images', filename);
    const dir = path.dirname(filepath);

    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(filepath, buffer);

    return NextResponse.json({ image: `/images/${filename}` });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

