import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
    try {
        console.log('🔍 Buscando solicitudes para cuidadores...');

        // Buscar todas las solicitudes PENDING (sin asignar)
        const requests = await db.serviceRequest.findMany({
            where: {
                status: 'PENDING'
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        console.log('📋 Solicitudes PENDING encontradas:', requests.length);
        console.log('📋 Solicitudes:', JSON.stringify(requests, null, 2));

        return NextResponse.json(requests);

    } catch (error) {
        console.error('❌ Error fetching caregiver requests:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
            { status: 500 }
        );
    }
}