import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const requestId = params.id;
        console.log('=== Fetching specific request ===', requestId);

        // Get user from token
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { error: 'No autorizado' },
                { status: 401 }
            );
        }

        const token = authHeader.split(' ')[1];
        let userId;

        try {
            const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
            userId = decoded.userId;
            console.log('User ID from token:', userId);
        } catch {
            return NextResponse.json(
                { error: 'Token inválido' },
                { status: 401 }
            );
        }

        // Test database connection
        try {
            await db.$connect();
            console.log('Database connected successfully');
        } catch (dbError) {
            console.error('Database connection failed:', dbError);
            return NextResponse.json(
                { error: 'Error de conexión a la base de datos' },
                { status: 500 }
            );
        }

        // Get user info
        const user = await db.user.findUnique({
            where: { id: userId }
        });

        if (!user) {
            console.log('User not found:', userId);
            return NextResponse.json(
                { error: 'Usuario no encontrado' },
                { status: 404 }
            );
        }

        // Get specific request
        const serviceRequest = await db.serviceRequest.findUnique({
            where: { id: requestId },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        phone: true
                    }
                },
                provider: {
                    select: {
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        if (!serviceRequest) {
            console.log('Request not found:', requestId);
            return NextResponse.json(
                { error: 'Solicitud no encontrada' },
                { status: 404 }
            );
        }

        // Check if user has access to this request
        if (serviceRequest.userId !== userId && user.role !== 'PROVIDER') {
            console.log('Access denied for user:', userId);
            return NextResponse.json(
                { error: 'No tienes permiso para ver esta solicitud' },
                { status: 403 }
            );
        }

        console.log('Request found and accessible:', serviceRequest.id);

        return NextResponse.json(serviceRequest);

    } catch (error) {
        console.error('Error fetching request:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor: ' + (error as Error).message },
            { status: 500 }
        );
    } finally {
        try {
            await db.$disconnect();
        } catch (error) {
            console.error('Database disconnect error:', error);
        }
    }
}