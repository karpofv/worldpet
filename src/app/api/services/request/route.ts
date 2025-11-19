import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        console.log('Datos recibidos en el servidor:', body);

        const {
            userId,
            serviceType,
            petInfo,
            serviceDetails,
            contactInfo
        } = body;

        if (!userId) {
            console.error('userId no proporcionado:', body);
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
        }

        // Validar campos requeridos
        if (!serviceType || !petInfo || !serviceDetails || !contactInfo) {
            return NextResponse.json({
                error: 'Missing required fields: serviceType, petInfo, serviceDetails, contactInfo'
            }, { status: 400 });
        }

        // Convertir objetos a strings JSON para SQLite
        const petInfoString = JSON.stringify(petInfo);
        const serviceDetailsString = JSON.stringify(serviceDetails);
        const contactInfoString = JSON.stringify(contactInfo);

        console.log('Creando solicitud con userId:', userId);

        // Create the service request
        const serviceRequest = await db.serviceRequest.create({
            data: {
                userId: userId,
                serviceType: serviceType,
                status: 'PENDING',
                petInfo: petInfoString,
                serviceDetails: serviceDetailsString,
                contactInfo: contactInfoString,
            },
        });

        console.log('Solicitud creada:', serviceRequest);

        return NextResponse.json(serviceRequest, { status: 201 });

    } catch (error) {
        console.error('Service request error:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
            { status: 500 }
        );
    }
}