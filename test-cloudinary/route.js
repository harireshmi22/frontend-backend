import { NextResponse } from 'next/server';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function POST(req) {
    try {
        // Test environment variables
        const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
        const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;


        console.log('Environment check:', {
            cloudName: cloudName ? 'SET' : 'MISSING',
            uploadPreset: uploadPreset ? 'SET' : 'MISSING'
        });

        if (!cloudName || !uploadPreset) {
            return NextResponse.json({
                success: false,
                error: 'Missing Cloudinary credentials',
                details: {
                    cloudName: cloudName ? 'SET' : 'MISSING',
                    uploadPreset: uploadPreset ? 'SET' : 'MISSING'
                }
            }, { status: 400 });
        }

        // Get the uploaded file from the request
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({
                success: false,
                error: 'No file provided'
            }, { status: 400 });
        }

        console.log('Uploading file:', file.name, file.type, file.size);

        // Try to upload to Cloudinary
        const result = await uploadToCloudinary(file);

        return NextResponse.json({
            success: true,
            message: 'Cloudinary upload successful',
            result: result,
            isCloudinaryUrl: result && result.includes('cloudinary.com')
        });

    } catch (error) {
        console.error('Test upload error:', error);
        return NextResponse.json({
            success: false,
            error: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}

export async function GET() {
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

    return NextResponse.json({
        environment: {
            cloudName: cloudName ? 'SET' : 'MISSING',
            uploadPreset: uploadPreset ? 'SET' : 'MISSING',
            cloudinaryUrl: cloudName ? `https://api.cloudinary.com/v1_1/${cloudName}/image/upload` : null
        }
    });
}
