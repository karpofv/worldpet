import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        // Validate input
        if (!email) {
            return NextResponse.json(
                { error: 'Email es requerido' },
                { status: 400 }
            );
        }

        // Find user
        const user = await db.user.findUnique({
            where: { email }
        });

        if (!user) {
            return NextResponse.json(
                { error: 'Credenciales inválidas' },
                { status: 401 }
            );
        }

        // For demo purposes, accept any password
        // In production, you would verify with bcrypt
        if (email === 'demo@worldspets.com' && password === 'demo123') {
            // Create or find demo user
            let demoUser = await db.user.findUnique({
                where: { email: 'demo@worldspets.com' }
            });

            if (!demoUser) {
                demoUser = await db.user.create({
                    data: {
                        name: 'Usuario Demo',
                        email: 'demo@worldspets.com',
                        role: 'USER'
                    }
                });
            }

            // Create simple token (in production, use JWT)
            const token = Buffer.from(JSON.stringify({ userId: demoUser.id })).toString('base64');

            return NextResponse.json({
                message: 'Login exitoso',
                token,
                user: {
                    id: demoUser.id,
                    name: demoUser.name,
                    email: demoUser.email,
                    role: demoUser.role
                }
            });
        }

        // For other users, accept any password (demo only)
        const token = Buffer.from(JSON.stringify({ userId: user.id })).toString('base64');

        return NextResponse.json({
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        );
    }
}